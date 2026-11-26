export default {
  id: "ecosystems",
  language: "r",
  pythonRedirect: "ecosystems-python",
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
  }
};
