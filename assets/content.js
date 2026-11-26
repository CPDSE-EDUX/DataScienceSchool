import computerLiteracy from "../content/computer-literacy/index.js";
import codingWorkflows from "../content/coding-workflows/index.js";
import introToCoding from "../content/intro-to-coding/index.js";
import dataVisualization from "../content/data-visualization/index.js";

// =====================================================================
//  SITE CONTENT
//  Site settings are here; modules and lessons are in the content/ folder.
//
//  Every lesson can exist in two languages: R and Python.
//  - The fields at the top level of a lesson are the R version.
//  - The "python" block holds the Python version. Anything you put there
//    replaces the R field of the same name when the reader picks Python
//    (for example a different title, task, why, body or sandbox).
//    Fields you leave out of "python" are shared by both languages.
//  - A reading lesson without a "python" block is shared. A lesson with an
//    R sandbox but no "python" block is shown in R only.
//  - For a separate language-specific page, set language to "r" or "python"
//    and put its content and sandbox in the top-level fields.
//
//  Lesson fields (all optional except id and title):
//    id        short name used in the web address, e.g. "boxplots"
//    title     shown in the sidebar and as the page headline
//    lede      one or two sentences under the headline
//    task      list of tasks (HTML allowed)
//    bonus     an extra task, shown with a "Bonus" label
//    why       the "Why it matters" text (HTML allowed)
//    body      free text for the page (HTML allowed), shown above the sandbox
//    quiz      list of questions, shown at the end of the lesson:
//              { q: "Question?", options: ["A", "B", "C"], answer: 1, explain: "Why B is right" }
//              answer is the position of the right option, counting from 0.
//              A lesson with only a quiz (no sandbox) works as a module quiz.
//    sandbox   { starter, solution, packages } — a code box that runs in the
//              browser. Leave out "solution" to hide the Solution tab.
//              R packages: e.g. ["ggplot2"]. Python packages: e.g. ["pandas", "matplotlib"].
//
//  Python data: the files in assets/data/ (mpg.csv, mtcars.csv) are ready to
//  read with pd.read_csv("mpg.csv"). Add a CSV there and list it in
//  DATA_FILES in assets/engines.js to make it available too.
//
//  Put { heading: "Some heading" } between lessons in a module's index.js
//  to split the sidebar.
//
//  Topic fields: id, short (card and menu name), title, description,
//  color (forest, sage, charcoal or mint) and image. Topics are numbered
//  Module 0, 1, 2 … in the order they appear in the list below.
//  A topic with an empty "lessons" list shows as "Coming soon".
//
//  Card images: put a photo in assets/images/ and set, for example,
//  image: "assets/images/visualisation.jpg". A wide photo works best
//  (about 800 × 450 pixels). Leave image empty ("") to show a plain
//  colour block instead.
//
//  ---------------------------------------------------------------------
//  EXAMPLE: a complete lesson with a code exercise, a Python version and
//  a quiz. Save it as a lesson file and import it in the module's index.js.
//
//  export default {
//    id: "conditions",
//    title: "Conditions",
//    lede: "Conditions let your code do different things depending on a value.",
//    task: ["Print <code>\"high\"</code> if <code>bp</code> is 140 or more, otherwise <code>\"normal\"</code>."],
//    bonus: "Add a third case: <code>\"low\"</code> below 90.",
//    why: "<p>Many rules in data work depend on a threshold.</p>",
//    sandbox: {
//      starter: `bp <- 150\n`,
//      solution: `bp <- 150\nif (bp >= 140) {\n  print("high")\n} else {\n  print("normal")\n}\n`
//    },
//    python: {
//      sandbox: {
//        starter: `bp = 150\n`,
//        solution: `bp = 150\nif bp >= 140:\n    print("high")\nelse:\n    print("normal")\n`
//      }
//    },
//    quiz: [
//      { q: "What does <code>else</code> do?",
//        options: ["Repeats the code", "Runs when the condition is false", "Ends the program"],
//        answer: 1,
//        explain: "The else part runs when the condition is not met." }
//    ]
//  };
//
//  A lesson with only id, title and body (and no code) is a reading lesson.
//  The "Clean Code" lesson in Coding Workflows is a full working example.
//
//  Numbered steps in a body:
//    <ol class="steps">
//      <li>First step</li>
//      <li>Second step</li>
//    </ol>
// =====================================================================

export const SITE = {
  name: "CPDSE Data Science School",
  tagline: "Lessons in data science for pharmaceutical research, from coding to good working practices. You can follow each lesson in R or Python, and the code runs in your browser without installing anything.",

  // The small live code box at the top of the homepage
  tryIt: {
    r: {
      code: `library(ggplot2)

ggplot(mpg, aes(displ, hwy, colour = drv)) +
  geom_point(size = 2)
`,
      packages: ["ggplot2"]
    },
    python: {
      code: `import pandas as pd
import matplotlib.pyplot as plt

mpg = pd.read_csv("mpg.csv")
for drv, cars in mpg.groupby("drv"):
    plt.scatter(cars.displ, cars.hwy, label=drv)
plt.legend(title="drv")
`,
      packages: ["pandas", "matplotlib"]
    }
  },

  topics: [
    computerLiteracy,
    codingWorkflows,
    introToCoding,
    dataVisualization
  ]
};
