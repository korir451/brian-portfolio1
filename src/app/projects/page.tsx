import fs from "node:fs";
import path from "node:path";

// Serve a static HTML projects page (as requested).
export default function ProjectsPage() {
  const htmlPath = path.join(process.cwd(), "public", "index.html");
  // Prefer the dedicated projects HTML file if it exists.
  const projectsHtmlPath = path.join(process.cwd(), "src", "app", "projects", "page.html");

  const fileToRead = fs.existsSync(projectsHtmlPath) ? projectsHtmlPath : htmlPath;
  const html = fs.readFileSync(fileToRead, "utf8");

  // eslint-disable-next-line react/no-danger
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}


