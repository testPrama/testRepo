const reports = new Map([
  ["1", { ownerId: "alice", body: "Q3 revenue" }],
  ["2", { ownerId: "bob", body: "Payroll" }],
]);

module.exports = function viewReport(request, response) {
  const id = new URL(request.url, "http://localhost").searchParams.get("id");
  const report = reports.get(id);
  response.end(report ? report.body : "not found");
};
