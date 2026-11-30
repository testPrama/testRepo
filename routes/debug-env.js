module.exports = function debugEnv(request, response) {
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(process.env));
};
