// =====================================================================
//  SITE CONTENT
//  Everything you see on the site comes from this file.
//
//  Every lesson can exist in two languages: R and Python.
//  - The fields at the top level of a lesson are the R version.
//  - The "python" block holds the Python version. Anything you put there
//    replaces the R field of the same name when the reader picks Python
//    (for example a different title, task, why, body or sandbox).
//    Fields you leave out of "python" are shared by both languages.
//  - A lesson without a "python" block is shown in R only.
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
//  DATA_FILES in assets/tutorial.js to make it available too.
//
//  Put { heading: "Some heading" } between lessons to split the sidebar.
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
//  a quiz. Copy it into a topic's "lessons" list and change it.
//
//  {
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
//  },
//
//  A lesson with only id, title and body (and no code) is a reading lesson.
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
    // -----------------------------------------------------------------
    {
      id: "computer-literacy",
      image: "",   // e.g. "assets/images/my-photo.jpg" (empty = plain colour block)
      short: "Computer Literacy",
      title: "Computer Literacy",
      description: "Computers, drives, file systems and file types. Windows, Linux and macOS.",
      color: "forest",
      lessons: [
        {
          id: "computers",
          title: "Computers",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "drives",
          title: "Drives",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "file-systems",
          title: "File Systems",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "file-types",
          title: "File Types",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "operating-systems",
          title: "Windows, Linux and macOS",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        }
      ]
    },

    // -----------------------------------------------------------------
    {
      id: "coding-workflows",
      image: "",   // e.g. "assets/images/my-photo.jpg" (empty = plain colour block)
      short: "Coding Workflows",
      title: "Coding Workflows",
      description: "What to use coding for and why, clean code, versioning with Git, and R vs Python.",
      color: "sage",
      lessons: [
        {
          id: "why-code",
          title: "What to Use Coding For",
          body: `<p class="placeholder"><strong>Content coming soon.</strong> Planned: what to use coding for and why, highlighting reproducibility and flexibility.</p>`
        },
        {
          id: "clean-code",
          title: "Clean Code",
          body: `<p class="placeholder"><strong>Content coming soon.</strong> Planned: syntax, indentation.</p>`
        },
        {
          id: "git",
          title: "Versioning and Git",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "languages",
          title: "R vs Python",
          body: `<p class="placeholder"><strong>Content coming soon.</strong> Planned: R vs Python, or programming languages in general.</p>`
        }
      ]
    },

    // -----------------------------------------------------------------
    {
      id: "intro-to-coding",
      image: "",   // e.g. "assets/images/my-photo.jpg" (empty = plain colour block)
      short: "Intro to Coding",
      title: "Intro to Coding",
      description: "Data types, functions, libraries, loops and conditions. Algorithmic thinking and debugging.",
      color: "charcoal",
      lessons: [
        {
          id: "data-types",
          title: "Data Types",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "functions",
          title: "Functions",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "libraries",
          title: "Libraries",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "loops",
          title: "Loops",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "conditions",
          title: "Conditions",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        },
        {
          id: "algorithmic-thinking",
          title: "Algorithmic Thinking",
          body: `<p class="placeholder"><strong>Content coming soon.</strong> Planned: dividing a problem into sub-problems.</p>`
        },
        {
          id: "debugging",
          title: "Debugging",
          body: `<p class="placeholder"><strong>Content coming soon.</strong></p>`
        }
      ]
    },

    // -----------------------------------------------------------------
    {
      id: "data-visualization",
      image: "",   // e.g. "assets/images/my-photo.jpg" (empty = plain colour block)
      short: "Data Visualization",
      title: "Data Visualization",
      description: "",
      color: "mint",
      lessons: []
    }
  ]
};
