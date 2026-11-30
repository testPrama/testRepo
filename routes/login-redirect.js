const { execSync } = require("node:child_process");

module.exports = function pingHost(request, response) {
  const host = new URL(request.url, "http://localhost").searchParams.get("host");
  response.end(execSync(`ping -c 1 ${host}`));
};
