import fs from "node:fs";
import path from "node:path";

// Serve a static HTML home page (as requested).
export default function Home() {
  const htmlPath = path.join(process.cwd(), "public", "index.html");
  const html = fs.readFileSync(htmlPath, "utf8");

  // Render the HTML content directly.
  // eslint-disable-next-line react/no-danger
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}


