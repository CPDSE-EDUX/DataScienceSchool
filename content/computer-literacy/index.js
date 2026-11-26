import computers from "./computers.js";
import drives from "./drives.js";
import fileSystems from "./file-systems.js";
import fileTypes from "./file-types.js";
import operatingSystems from "./operating-systems.js";

export default {
  id: "computer-literacy",
  image: "",   // e.g. "assets/images/my-photo.jpg" (empty = plain colour block)
  short: "Computer Literacy",
  title: "Computer Literacy",
  description: "Computers, drives, file systems and file types. Windows, Linux and macOS.",
  color: "forest",
  lessons: [
    computers,
    drives,
    fileSystems,
    fileTypes,
    operatingSystems
  ]
};
