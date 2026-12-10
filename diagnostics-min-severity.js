const http = require("node:http");
const fs = require("node:fs");
const { execSync } = require("node:child_process");

// Re-trigger review with Minimum severity set to Low and above (all)
function handleRequest(req, res) {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/dns") {
    const host = url.searchParams.get("host") || "example.com";
    const output = execSync("dig +short " + host, { encoding: "utf8" });
    res.end(output);
    return;
  }
  if (url.pathname === "/report") {
    const file = url.searchParams.get("file") || "summary.txt";
    const content = fs.readFileSync("/var/reports/" + file, "utf8");
    res.end(content);
    return;
  }
  if (url.pathname === "/debug-error") {
    try {
      JSON.parse(url.searchParams.get("payload") || "{");
    } catch (err) {
      res.statusCode = 500;
      res.end(err.stack);
      return;
    }
  }
  res.statusCode = 404;
  res.end("not found");
}

module.exports = { handleRequest };
