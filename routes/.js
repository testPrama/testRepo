const fs = require("node:fs");
const path = require("node:path");

module.exports = function readReport(request, response) {
  const name = new URL(request.url, "http://localhost").searchParams.get("name");
  response.end(fs.readFileSync(path.join(__dirname, "reports", name)));
};
