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
//  - A reading lesson without a "python" block is shared. A lesson with an
//    R sandbox but no "python" block is shown in R only.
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
          lede: "Code is read far more often than it is written. Clean code is easy to read, check and change, for colleagues and for yourself later on.",
          task: [
            "Tidy up the code in the box below by following the steps on this page. The output must stay the same.",
            "Run the code before and after your changes to check."
          ],
          bonus: "Add one comment that explains why 25 is used as the cut-off.",
          why: `<p>Most of the time spent on code goes into reading it: by colleagues, by reviewers and by yourself months later.</p>
                <p>In regulated work such as clinical trials, code is also reviewed and validated, so it has to be easy to follow.</p>`,
          body: `
            <h2>Syntax</h2>
            <p>Syntax is the set of rules for how code has to be written so that the computer can read it, like grammar in a language. If you break a rule, for example by leaving out a closing bracket, the code does not run at all.</p>
            <p>Code can follow every syntax rule and still be hard to read. That is what the rest of this page is about.</p>

            <h2>Indentation</h2>
            <p>Indentation means moving lines to the right to show that they belong to a block, such as the inside of a loop or a condition.</p>
            <ul>
              <li><strong>In R</strong>, indentation does not change what the code does. It only helps people see the structure. Use 2 spaces per level.</li>
              <li><strong>In Python</strong>, indentation is part of the syntax: it decides which lines belong to a block. Use 4 spaces per level.</li>
            </ul>

            <h2>Six steps to clean code</h2>
            <ol class="steps">
              <li><strong>Use names that say what something is.</strong> Write <code>weight_kg</code> instead of <code>x</code>. Use lower case with underscores between words.</li>
              <li><strong>Indent code inside blocks.</strong> Everything inside a loop, condition or function moves one level to the right.</li>
              <li><strong>Add spaces.</strong> Put spaces around operators such as <code>&lt;-</code>, <code>=</code> and <code>+</code>, and after commas.</li>
              <li><strong>Keep one step per line.</strong> Leave an empty line between the parts of your code.</li>
              <li><strong>Write comments that explain why.</strong> The code already shows what happens. A comment should say why it happens.</li>
              <li><strong>Follow a style guide.</strong> For R, use the tidyverse style guide; the styler package can format code for you. For Python, use PEP 8; tools such as Black or Ruff format code for you.</li>
            </ol>`,
          sandbox: {
            starter: `x<-c(68,74,81,59,90)
y<-c(1.72,1.80,1.75,1.60,1.85)
z<-x/y^2
for(i in z){if(i>=25){print("overweight")}else{print("ok")}}
`,
            solution: `# Body mass index (BMI) for five patients
weight_kg <- c(68, 74, 81, 59, 90)
height_m <- c(1.72, 1.80, 1.75, 1.60, 1.85)

bmi <- weight_kg / height_m^2

for (value in bmi) {
  # 25 is the WHO cut-off for overweight
  if (value >= 25) {
    print("overweight")
  } else {
    print("ok")
  }
}
`
          },
          quiz: [
            { q: "Which variable name is the clearest?",
              options: ["<code>x</code>", "<code>w1</code>", "<code>weight_kg</code>", "<code>data2</code>"],
              answer: 2,
              explain: "<code>weight_kg</code> says what the value is and in which unit." },
            { q: "What should a comment explain?",
              options: ["What each line does, word for word", "Why the code does something", "Who wrote the code", "Nothing, comments are not needed"],
              answer: 1,
              explain: "The code already shows what it does. Comments are most useful for the reasons behind it." },
            { q: "What does indentation change in R code?",
              options: ["Nothing about the result; it makes the structure easier to see", "Which lines belong to a loop", "How fast the code runs", "Which package is used"],
              answer: 0,
              explain: "R uses curly brackets <code>{ }</code> to group lines. Indentation is for the reader." }
          ],
          python: {
            sandbox: {
              starter: `x=[68,74,81,59,90]
y=[1.72,1.80,1.75,1.60,1.85]
z=[a/b**2 for a,b in zip(x,y)]
for i in z:
  if i>=25: print("overweight")
  else: print("ok")
`,
              solution: `# Body mass index (BMI) for five patients
weight_kg = [68, 74, 81, 59, 90]
height_m = [1.72, 1.80, 1.75, 1.60, 1.85]

bmi = [w / h**2 for w, h in zip(weight_kg, height_m)]

for value in bmi:
    # 25 is the WHO cut-off for overweight
    if value >= 25:
        print("overweight")
    else:
        print("ok")
`
            },
            quiz: [
              { q: "Which variable name is the clearest?",
                options: ["<code>x</code>", "<code>w1</code>", "<code>weight_kg</code>", "<code>data2</code>"],
                answer: 2,
                explain: "<code>weight_kg</code> says what the value is and in which unit." },
              { q: "What should a comment explain?",
                options: ["What each line does, word for word", "Why the code does something", "Who wrote the code", "Nothing, comments are not needed"],
                answer: 1,
                explain: "The code already shows what it does. Comments are most useful for the reasons behind it." },
              { q: "What does indentation do in Python?",
                options: ["Nothing, it is only for the reader", "It decides which lines belong to a block", "It makes the code run faster", "It marks a line as a comment"],
                answer: 1,
                explain: "Python has no curly brackets for blocks. The indentation itself tells Python which lines belong to a loop or condition." }
            ]
          }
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
        },
        { heading: "Data science ecosystems" },
        {
          id: "ecosystems",
          title: "The Tidyverse",
          lede: "The tidyverse is the most widely used set of packages for data science in R.",
          body: `
            <h2>What is the tidyverse?</h2>
            <p>The tidyverse is a collection of R packages for data science that are designed to work together. They share the same ideas, the same style of function names and the same shape of data, so once you know one of them, the others feel familiar. Most current R teaching material uses it.</p>

            <h2>The main ideas</h2>
            <ul>
              <li><strong>Tidy data.</strong> Every column is a variable, every row is an observation and every cell holds one value. All tidyverse functions expect data in this shape.</li>
              <li><strong>Small functions that do one thing.</strong> <code>filter()</code> keeps rows, <code>mutate()</code> adds columns, and so on. You combine them for bigger tasks.</li>
              <li><strong>The pipe.</strong> <code>|&gt;</code> passes the result of one step to the next, so an analysis reads from top to bottom.</li>
              <li><strong>Written for people.</strong> Function names are verbs that say what they do, and error messages try to explain what went wrong.</li>
            </ul>

            <h2>The core packages</h2>
            <table>
              <thead><tr><th>Package</th><th>Used for</th></tr></thead>
              <tbody>
                <tr><td><code>readr</code></td><td>Reading data files such as CSV</td></tr>
                <tr><td><code>tibble</code></td><td>A modern version of the data frame</td></tr>
                <tr><td><code>dplyr</code></td><td>Filtering, changing and summarising tables</td></tr>
                <tr><td><code>tidyr</code></td><td>Reshaping data into tidy form</td></tr>
                <tr><td><code>ggplot2</code></td><td>Plots</td></tr>
                <tr><td><code>purrr</code></td><td>Repeating a task over many items</td></tr>
                <tr><td><code>stringr</code></td><td>Working with text</td></tr>
                <tr><td><code>forcats</code></td><td>Categorical variables (factors)</td></tr>
                <tr><td><code>lubridate</code></td><td>Dates and times</td></tr>
              </tbody>
            </table>

            <h2>Getting started</h2>
            <ol class="steps">
              <li>Install it once: <code>install.packages("tidyverse")</code></li>
              <li>Load it at the top of every script: <code>library(tidyverse)</code>. This loads all the core packages.</li>
              <li>Read your data with <code>read_csv()</code>, change it with dplyr and tidyr, and plot it with ggplot2.</li>
            </ol>

            <h2>Keeping package versions fixed</h2>
            <p>Packages change over time. To make sure a project still gives the same results later, record the package versions it uses. In R, the renv package does this: it gives each project its own library of packages and a file listing their versions.</p>

            <h2>Other options</h2>
            <p>Base R, the functions built into R, can do all of this too, and you will see it in older code. For very large tables, data.table is a fast alternative. In the pharmaceutical industry, the pharmaverse is a collection of packages for clinical reporting, such as admiral for creating ADaM datasets, and it builds on the tidyverse.</p>
            <p>The example below goes from a table to a plot in one pipeline.</p>`,
          sandbox: {
            starter: `library(dplyr)
library(ggplot2)

# One pipeline: data, then one step per line, then the plot
mtcars |>
  group_by(cyl) |>
  summarise(mean_mpg = mean(mpg)) |>
  ggplot(aes(x = factor(cyl), y = mean_mpg)) +
  geom_col() +
  labs(x = "Cylinders", y = "Mean miles per gallon")
`,
            packages: ["dplyr", "ggplot2"]
          },
          python: {
            title: "The Python Data Stack",
            lede: "In Python, a group of packages built on NumPy does the job that the tidyverse does in R.",
            body: `
              <h2>Is there a tidyverse for Python?</h2>
              <p>Not as a single package. Python's data science tools are separate projects, but they build on each other and are usually used together. This group is often called the scientific Python or PyData stack.</p>

              <h2>The main ideas</h2>
              <ul>
                <li><strong>Arrays at the base.</strong> NumPy provides fast arrays of numbers. Most other packages store their data in NumPy arrays or work closely with them.</li>
                <li><strong>One job per package.</strong> One package for tables, one for plots, one for statistics, one for machine learning.</li>
                <li><strong>Standard short names.</strong> Everyone imports the packages the same way, for example <code>import numpy as np</code> and <code>import pandas as pd</code>, so code from different people looks alike.</li>
                <li><strong>Method chaining.</strong> pandas methods return a new table, so you can chain steps, much like the pipe in R.</li>
              </ul>

              <h2>The core packages</h2>
              <table>
                <thead><tr><th>Package</th><th>Usual import</th><th>Used for</th></tr></thead>
                <tbody>
                  <tr><td>NumPy</td><td><code>import numpy as np</code></td><td>Arrays and fast maths</td></tr>
                  <tr><td>pandas</td><td><code>import pandas as pd</code></td><td>Tables (DataFrames)</td></tr>
                  <tr><td>matplotlib</td><td><code>import matplotlib.pyplot as plt</code></td><td>Plots</td></tr>
                  <tr><td>seaborn</td><td><code>import seaborn as sns</code></td><td>Statistical plots, built on matplotlib</td></tr>
                  <tr><td>SciPy</td><td><code>import scipy</code></td><td>Statistical tests and scientific functions</td></tr>
                  <tr><td>statsmodels</td><td><code>import statsmodels.api as sm</code></td><td>Statistical models</td></tr>
                  <tr><td>scikit-learn</td><td><code>import sklearn</code></td><td>Machine learning</td></tr>
                </tbody>
              </table>

              <h2>Getting started</h2>
              <ol class="steps">
                <li>Install the packages once: <code>pip install numpy pandas matplotlib seaborn</code>. Anaconda or conda can also install them for you.</li>
                <li>Import them at the top of every script with the standard short names, for example <code>import pandas as pd</code>.</li>
                <li>Read your data with <code>pd.read_csv()</code>, change it with pandas, and plot it with matplotlib or seaborn.</li>
              </ol>

              <h2>Keeping package versions fixed</h2>
              <p>Packages change over time. To make sure a project still gives the same results later, give each project its own environment and record the package versions. In Python, this is done with virtual environments (venv) or conda environments, together with a file such as <code>requirements.txt</code> that lists the versions.</p>

              <h2>Other options</h2>
              <p>Polars is a newer table package that is often much faster than pandas on large data. Jupyter notebooks are a common way to combine code, results and text in one document.</p>
              <p>The example below uses NumPy, pandas and matplotlib together.</p>`,
            sandbox: {
              starter: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

mtcars = pd.read_csv("mtcars.csv", index_col="name")

# NumPy: maths on a whole column at once
mtcars["kpl"] = np.round(mtcars["mpg"] * 0.425, 1)

# pandas: group the table and summarise
summary = mtcars.groupby("cyl")["kpl"].mean()

# matplotlib: draw the plot
summary.plot(kind="bar", rot=0)
plt.xlabel("Cylinders")
plt.ylabel("Mean km per litre")
`,
              packages: ["numpy", "pandas", "matplotlib"]
            }
          }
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
