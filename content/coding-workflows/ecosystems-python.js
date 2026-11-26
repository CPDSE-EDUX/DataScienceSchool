export default {
  id: "ecosystems-python",
  language: "python",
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
};
