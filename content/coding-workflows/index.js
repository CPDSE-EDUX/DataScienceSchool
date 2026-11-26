import whyCode from "./why-code.js";
import cleanCode from "./clean-code.js";
import git from "./git.js";
import languages from "./languages.js";
import ecosystems from "./ecosystems.js";
import ecosystemsPython from "./ecosystems-python.js";

export default {
  id: "coding-workflows",
  image: "",   // e.g. "assets/images/my-photo.jpg" (empty = plain colour block)
  short: "Coding Workflows",
  title: "Coding Workflows",
  description: "What to use coding for and why, clean code, versioning with Git, and R vs Python.",
  color: "sage",
  lessons: [
    whyCode,
    cleanCode,
    git,
    languages,
    { heading: "Data science ecosystems" },
    ecosystems,
    ecosystemsPython
  ]
};
