// =====================================================================
//  Shared code-running engines (R via webR, Python via Pyodide) and the
//  code editor. Used by the homepage and the lesson pages.
// =====================================================================

export const WEBR_URL = "https://webr.r-wasm.org/latest/webr.mjs";
export const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
export const DATA_FILES = ["mpg.csv", "mtcars.csv"];   // in assets/data/, readable from Python

const FILE_ERROR = "This page has to be opened from a web address (for example your GitHub Pages site or a local server), not as a file on your computer.";

export function startEngine(lang, packages, size, onProgress) {
  if (location.protocol === "file:") return Promise.reject(new Error(FILE_ERROR));
  return lang === "python"
    ? startPython(packages, size, onProgress)
    : startR(packages, size, onProgress);
}

// Each engine starts, then runs code and returns
// { lines: [{ type: "stdout" | "stderr", text }], image: ImageBitmap | null }
export async function startR(packages, size, onProgress = () => {}) {
  let WebR;
  try {
    ({ WebR } = await import(WEBR_URL));
  } catch (e) {
    throw new Error("Couldn't download R. Check your internet connection. Note that previews inside other apps often block this; open the page in a normal browser tab.");
  }
  const webR = new WebR();
  await webR.init();
  await webR.evalRVoid("options(width = 60)");
  if (packages.length) {
    onProgress(`Installing ${packages.join(", ")}…`);
    await webR.installPackages(packages, { quiet: true });
    for (const pkg of packages) {
      await webR.evalRVoid(`suppressPackageStartupMessages(library(${pkg}))`);   // hide start-up messages
    }
  }
  if (packages.includes("ggplot2")) {
    await webR.evalRVoid("ggplot2::theme_set(ggplot2::theme_minimal(base_size = 14))");
  }
  return {
    async run(code) {
      const shelter = await new webR.Shelter();
      try {
        const res = await shelter.captureR(code, {
          withAutoprint: true, captureStreams: true, captureConditions: false,
          captureGraphics: { width: size.w, height: size.h }
        });
        return {
          lines: res.output.filter(o => o.type === "stdout" || o.type === "stderr")
                           .map(o => ({ type: o.type, text: o.data })),
          image: res.images.length ? res.images[res.images.length - 1] : null
        };
      } catch (e) {
        return { lines: [{ type: "stderr", text: "Error: " + e.message }], image: null };
      } finally {
        await shelter.purge();
      }
    }
  };
}

// Python helper: runs the code like a notebook cell (shows the last value),
// gives short error messages, and returns the last matplotlib figure as PNG.
const PY_HELPER = `
import ast, io, base64, sys, traceback, warnings
warnings.filterwarnings("ignore", category=DeprecationWarning)
warnings.filterwarnings("ignore", category=FutureWarning)
try:
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from cycler import cycler
    plt.show = lambda *a, **k: None
    plt.rcParams.update({
        "figure.figsize": (5.0, 3.8), "font.size": 10,
        "axes.spines.top": False, "axes.spines.right": False,
        "axes.edgecolor": "#9a9a9a", "axes.grid": True, "axes.axisbelow": True,
        "grid.color": "#e6e6e6", "axes.titleweight": "bold",
        "axes.prop_cycle": cycler(color=["#3C5E3E", "#1f77b4", "#ff7f0e", "#d62728", "#9467bd",
                                         "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"]),
    })
except ImportError:
    plt = None
try:
    import pandas as pd
    pd.set_option("display.width", 200)
    pd.set_option("display.max_columns", 30)
except ImportError:
    pass

def _cpdse_is_plot_object(v):
    mod = getattr(type(v), "__module__", "") or ""
    if mod.startswith("matplotlib"):
        return True
    if isinstance(v, (list, tuple)) and v:
        return any(_cpdse_is_plot_object(x) for x in v)
    if mod.startswith("numpy") and getattr(v, "dtype", None) == object and getattr(v, "size", 0):
        return _cpdse_is_plot_object(v.flat[0])
    return False

def _cpdse_run(src, dpi):
    if plt: plt.close("all")
    ns = {"__name__": "__main__"}
    try:
        tree = ast.parse(src, "<code>")
        last = None
        if tree.body and isinstance(tree.body[-1], ast.Expr):
            last = ast.Expression(tree.body.pop().value)
        exec(compile(tree, "<code>", "exec"), ns)
        if last is not None:
            value = eval(compile(last, "<code>", "eval"), ns)
            if value is not None and not _cpdse_is_plot_object(value):
                print(repr(value))
    except SyntaxError as e:
        print(f"SyntaxError (line {e.lineno}): {e.msg}", file=sys.stderr)
    except Exception as e:
        frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == "<code>"]
        where = f" (line {frames[-1].lineno})" if frames else ""
        print(f"{type(e).__name__}{where}: {e}", file=sys.stderr)
    if not plt or not plt.get_fignums():
        return ""
    fig = plt.figure(plt.get_fignums()[-1])
    fig.tight_layout()
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=dpi)
    plt.close("all")
    return base64.b64encode(buf.getvalue()).decode()
`;

export async function startPython(packages, size, onProgress = () => {}) {
  let loadPyodide;
  try {
    ({ loadPyodide } = await import(PYODIDE_URL + "pyodide.mjs"));
  } catch (e) {
    throw new Error("Couldn't download Python. Check your internet connection. Note that previews inside other apps often block this; open the page in a normal browser tab.");
  }
  const py = await loadPyodide({ indexURL: PYODIDE_URL });
  if (packages.length) {
    onProgress(`Installing ${packages.join(", ")}…`);
    await py.loadPackage(packages);
  }
  // Make the course data files available, e.g. pd.read_csv("mpg.csv")
  await Promise.all(DATA_FILES.map(async f => {
    const res = await fetch(new URL(`data/${f}`, import.meta.url));
    if (res.ok) py.FS.writeFile(f, new Uint8Array(await res.arrayBuffer()));
  }));
  py.runPython(PY_HELPER);
  const runner = py.globals.get("_cpdse_run");

  let lines = [];
  py.setStdout({ batched: text => lines.push({ type: "stdout", text }) });
  py.setStderr({ batched: text => lines.push({ type: "stderr", text }) });

  return {
    async run(code) {
      lines = [];
      const dpi = Math.round(100 * (window.devicePixelRatio || 1));
      const b64 = runner(code, dpi);
      let image = null;
      if (b64) {
        const blob = await (await fetch("data:image/png;base64," + b64)).blob();
        image = await createImageBitmap(blob);
      }
      return { lines, image };
    }
  };
}

// =====================================================================
//  Code editor: CodeMirror with R/Python colours, or a plain text box
//  if the editor library can't be downloaded.
// =====================================================================
const loadScript = src => new Promise((resolve, reject) => {
  const el = document.createElement("script");
  el.src = src; el.onload = resolve; el.onerror = reject;
  document.head.appendChild(el);
});

async function ensureCodeMirror() {
  if (window.CodeMirror) return;
  try {
    const base = "https://cdn.jsdelivr.net/npm/codemirror@5.65.16/";
    await loadScript(base + "lib/codemirror.min.js");
    await loadScript(base + "mode/r/r.min.js");
    await loadScript(base + "mode/python/python.min.js");
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = base + "lib/codemirror.min.css";
    document.head.appendChild(css);
  } catch (e) { /* use the plain text box */ }
}

// Returns { getValue(), setValue(code), setLang(lang) }
export async function createEditor(textarea, lang, onRun) {
  await ensureCodeMirror();
  if (window.CodeMirror) {
    const cm = CodeMirror.fromTextArea(textarea, {
      mode: lang === "python" ? "python" : "r",
      lineNumbers: true, lineWrapping: true,
      indentUnit: lang === "python" ? 4 : 2, tabSize: 4, viewportMargin: Infinity,
      extraKeys: {
        "Ctrl-Enter": () => onRun(), "Cmd-Enter": () => onRun(),
        Tab: c => c.execCommand("insertSoftTab")
      }
    });
    // Extra colours: function calls and argument names
    cm.addOverlay({
      token(stream) {
        if (stream.match(/^[A-Za-z_.][\w.]*(?=\s*\()/)) return "fn";
        if (stream.match(/^[A-Za-z_.][\w.]*(?=\s*=(?!=))/)) return "argname";
        if (stream.match(/^[A-Za-z_.][\w.]*/)) return null;
        stream.next();
        return null;
      }
    });
    return {
      getValue: () => cm.getValue(),
      setValue: v => cm.setValue(v),
      setLang: l => {
        cm.setOption("mode", l === "python" ? "python" : "r");
        cm.setOption("indentUnit", l === "python" ? 4 : 2);
      }
    };
  }
  let indent = lang === "python" ? "    " : "  ";
  textarea.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun(); }
    if (e.key === "Tab") {
      e.preventDefault();
      const { selectionStart: a, selectionEnd: b, value } = textarea;
      textarea.value = value.slice(0, a) + indent + value.slice(b);
      textarea.selectionStart = textarea.selectionEnd = a + indent.length;
    }
  });
  return {
    getValue: () => textarea.value,
    setValue: v => { textarea.value = v; },
    setLang: l => { indent = l === "python" ? "    " : "  "; }
  };
}

// Draw an engine image (ImageBitmap) onto a canvas at a given CSS width
export function drawImage(canvas, image, cssWidth) {
  canvas.width = image.width;
  canvas.height = image.height;
  canvas.getContext("2d").drawImage(image, 0, 0);
  canvas.style.width = cssWidth + "px";
  canvas.style.display = "block";
}
