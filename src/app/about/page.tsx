import fs from "node:fs";
import path from "node:path";

// Serve a static HTML about page (as requested).
export default function AboutPage() {
  const htmlPath = path.join(process.cwd(), "src", "app", "about", "page.html");
  const fallbackHtmlPath = path.join(process.cwd(), "public", "index.html");

  const fileToRead = fs.existsSync(htmlPath) ? htmlPath : fallbackHtmlPath;
  const html = fs.readFileSync(fileToRead, "utf8");

  // eslint-disable-next-line react/no-danger
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}


