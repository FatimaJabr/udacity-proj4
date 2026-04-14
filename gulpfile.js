import gulp from "gulp";
import shell from "gulp-shell";

const { task } = gulp;

task("default", shell.task(["npx parcel index.html --open"]));

task("test",shell.task(["npx mocha"]));

task("cypress",shell.task(["npx cypress run"]));

