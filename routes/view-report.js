module.exports = function isAdmin(request) {
  const token = request.headers["x-admin-token"];
  return token == process.env.ADMIN_TOKEN;
};
