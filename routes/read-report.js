module.exports = function redirectAfterLogin(request, response) {
  const next = new URL(request.url, "http://localhost").searchParams.get("next");
  response.writeHead(302, { Location: next ?? "/" });
  response.end();
};
