# CPDSE Data Science School

A W3Schools-style tutorial site: a homepage with a grid of topics, and tutorial pages with a lesson sidebar, Previous/Next buttons and code boxes that run in the browser. Lessons can include **R** (using [webR](https://docs.r-wasm.org/webr/latest/)) or **Python** (using [Pyodide](https://pyodide.org/)) examples. It's all static files, so GitHub Pages can host it for free.

## Files

```
index.html          homepage (topic grid)
tutorial.html       every lesson page uses this one file
content/
  coding-workflows/
    index.js        module details, lesson imports and sidebar order
    clean-code.js   one file per lesson
    ...
  computer-literacy/
  intro-to-coding/
  data-visualization/
assets/
  content.js        site settings and module order
  style.css         colours and layout (CPDSE palette)
  home.js           homepage: live code box, progress, topic cards
  engines.js        runs R (webR) and Python (Pyodide), and the code editor
  tutorial.js       sidebar, lesson page and R sandbox logic
  common.js         shared top bar and language helpers
  data/             CSV files the Python lessons read (mpg.csv, mtcars.csv)
```

## Put it online with GitHub Pages

1. On github.com, click **New repository**, give it a name (for example `tutorials`), set it to **Public**, and click **Create repository**.
2. Click **uploading an existing file**. Upload **everything inside the folder**, including `index.html`, `tutorial.html`, `README.md`, and the entire `assets` and `content` folders. Click **Commit changes**.
   Check that both `assets` and `content` appear as folders in the repository. If you only see the files inside them, the page won't find them.
3. Go to **Settings → Pages**. Set **Source** to *Deploy from a branch*, choose **Branch:** `main` and **/ (root)**, then click **Save**.
4. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/tutorials/`.

To update the site later, upload the changed files again in the same way.

## Adding or changing lessons

Each module has a folder in `content/`. Edit a lesson's own `.js` file there; the module's `index.js` holds its details, lesson imports and sidebar order. The comment at the top of `assets/content.js` explains the lesson fields and has a complete example. Placeholder lessons say *Content coming soon*; replace their `body` with your text.

- **R and Python:** the top-level fields of a lesson are the R version. The `python: { ... }` block inside a lesson holds the Python version; anything in it replaces the R field with the same name, and anything left out is shared. Reading lessons without a `python` block appear on both journeys; a lesson with an R sandbox but no `python` block appears only on the R journey.
- **Journey sidebar:** shared lessons, including those with a `python` block, appear once on both colored tracks and share completion. Their code box contains the language switch. When the main content differs substantially, use separate pages with independent completion: set `language: "r"` or `language: "python"` and put the page's content and sandbox in its top-level fields. These pages have no language switch.
- **New lesson:** copy a lesson file in the module's folder, give the lesson a new `id`, and change the text and code. Add an import for the new file to the module's `index.js`, then add its imported name to the `lessons` array where it should appear.
- **New module:** create a folder with an `index.js`, using an existing module as a template. Import it in `assets/content.js` and add it to the `topics` array. A module with `lessons: []` shows as *Coming soon* on the homepage.
- **Sidebar sections:** put `{ heading: "Some heading" }` between lessons in the module's `index.js`.
- **Packages:** list the packages the lesson needs in `packages`, for example `["ggplot2"]` for R or `["pandas", "matplotlib"]` for Python.
- **Python data:** put a CSV in `assets/data/` and add its name to `DATA_FILES` at the top of `assets/engines.js`. Lessons can then read it with `pd.read_csv("yourfile.csv")`.
- A lesson without `sandbox` is a plain text page. A sandbox without `solution` hides the Solution tab.

The address of a lesson is `tutorial.html?topic=TOPIC-ID&lesson=LESSON-ID&lang=r` (or `&lang=python`). The site remembers the reader's last language choice.

## Homepage

- **Live code box:** the snippets are in `tryIt` near the top of `assets/content.js`. R or Python only downloads when a visitor presses Run.
- **Card images:** put a photo in `assets/images/` (a wide picture, about 800 × 450 pixels, works best) and set `image: "assets/images/your-photo.jpg"` in the module's `index.js`. Leave `image: ""` for a plain colour block. A soft shade is added at the bottom so the title stays readable on any photo.
- **Site name:** change `name` at the top of `content.js`.

## Progress

- Visitors tick tasks, click *Mark lesson as done*, or get every answer right in a module quiz. Progress and the last lesson visited are saved in their own browser, and the homepage shows *Continue where you left off* and a progress bar on each topic.
- **My progress** (top right on every page) shows a progress code such as `5C0C-8HY7` and a link. Opening the link, or typing the code into *Restore from a code*, brings the progress back in any browser. Each group of 4 characters is one finished lesson.
- Codes keep working when you add or reorder lessons. Only changing a lesson's `id` makes that lesson's part of old codes unknown.
- The tidyverse and Python data stack are separate lessons. Older completion records for their former shared lesson remain credited to the tidyverse; the old records did not identify a language.
- Nothing is stored online: the code itself contains the progress, so after finishing more lessons a visitor needs a new code.

## Lesson text tools

- **Numbered steps:** in a lesson's `body`, write `<ol class="steps"><li>First step</li><li>Second step</li></ol>`. Each item gets a numbered circle, joined by a dashed line.
- **Tables:** normal HTML tables (`<table>`, `<tr>`, `<th>`, `<td>`) are styled automatically.
- **Full example:** the *Clean Code* lesson in Coding Workflows uses text, steps, a task, R and Python code and a quiz. Copy it as a template.

## Quizzes

Add a `quiz` list to any lesson (the example lesson at the top of `content.js` has one):

```js
quiz: [
  { q: "What does the line inside a box show?",
    options: ["The mean", "The median", "The maximum"],
    answer: 1,                       // position of the right option, counting from 0
    explain: "The line is the median." }
]
```

- In a lesson with a code box, the quiz appears under it as a *Quick quiz*.
- A lesson with only a quiz works as a module quiz, for example at the end of a module under a sidebar heading such as `{ heading: "Test yourself" }`. Getting every answer right marks it as done.
- Put a `quiz` inside the `python` block for Python-specific questions.

## Testing it on your own computer## Testing it on your own computer

Double-clicking `index.html` won't work, because browsers block these pages when opened as files. In the folder, run:

```
python3 -m http.server
```

Then open http://localhost:8000.

## Notes

- The first lesson page you open in each language takes about 15–30 seconds while R or Python downloads. After that the browser caches it.
- Python lessons show the value of the last line automatically, like a Jupyter notebook. Use `print()` to show other values.
- Plots use `theme_minimal(base_size = 14)` by default to match the page. To change this, edit the `theme_set(...)` line in `assets/tutorial.js`.
