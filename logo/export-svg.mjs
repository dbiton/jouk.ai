// Converts the two pages of mark.pdf into the SVG files the site uses.
import { readFileSync, writeFileSync } from "node:fs";
import * as mupdf from "mupdf";

const here = (path) => new URL(path, import.meta.url);
const pdf = mupdf.Document.openDocument(
  readFileSync(here("mark.pdf")),
  "application/pdf",
);

["../public/logo.svg", "../app/icon.svg"].forEach((target, index) => {
  const page = pdf.loadPage(index);
  const output = new mupdf.Buffer();
  const writer = new mupdf.DocumentWriter(output, "svg", "");
  page.run(writer.beginPage(page.getBounds()), mupdf.Matrix.identity);
  writer.endPage();
  writer.close();
  writeFileSync(here(target), output.asUint8Array());
  console.log(`Wrote ${target.slice(3)}`);
});
