const { exec } = require("node:child_process");
function exportUser(username, cb) {
  exec("tar -czf /tmp/out.tgz /data/" + username, cb);
}
module.exports = { exportUser };
