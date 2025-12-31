import nunjucks from "nunjucks";
import fs from "fs";

nunjucks.configure("src/templates", { autoescape: true });

const pages = ["index", "about", "menu", "contact"];

if (!fs.existsSync("dist")) {
  fs.mkdirSync("dist");
}

pages.forEach((page) => {
  const html = nunjucks.render(`${page}.njk`);
  fs.writeFileSync(`dist/${page}.html`, html);
});
