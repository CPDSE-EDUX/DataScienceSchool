export default {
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
};
