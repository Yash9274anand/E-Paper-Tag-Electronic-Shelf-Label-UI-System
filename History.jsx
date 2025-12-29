
import  { useState } from "react";
import Navbar from "./Navbar";

const initialData = [
  {
    id: 1,
    template: "Store Update",
    info: "Price updated",
    date: "2025-01-10",
    status: "Success",
  },
  {
    id: 2,
    template: "Promo Banner",
    info: "New banner deployed",
    date: "2025-01-11",
    status: "Pending",
  },
  {
    id: 3,
    template: "Inventory Sync",
    info: "Stock refreshed",
    date: "2025-01-12",
    status: "Failed",
  },
];

export default function HistoryUpdates() {
  const [search, setSearch] = useState("");
  const [data] = useState(initialData);

  const filteredData = data.filter((item) =>
    Object.values(item)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const exportToCSV = () => {
    const headers = ["Template", "Info", "Date", "Status"];
    const rows = filteredData.map(item =>
      [item.template, item.info, item.date, item.status].join(",")
    );

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows].join("\n");

    const link = document.createElement("a");
    link.href = csvContent;
    link.download = "history_updates.csv";
    link.click();
  };

  return (
    <div className="container-fluid  bg-light min-vh-100">
      <Navbar/>
      <div className="card shadow-sm mb-3">
        <div className="card-body d-flex justify-content-between align-items-center">
          <input
            type="text"
            className="form-control w-50"
            placeholder="Search / Filter updates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="btn btn-outline-primary ms-3" onClick={exportToCSV}>
            Export to CSV
          </button>
        </div>
      </div>

      {/* -------- History Table -------- */}
      <div className="card shadow-sm">
        <div className="card-header fw-bold">
          History of Updates
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Template</th>
                <th>Info</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.template}</td>
                    <td>{item.info}</td>
                    <td>{item.date}</td>
                    <td>
                      <span
                        className={`badge ${
                          item.status === "Success"
                            ? "bg-success"
                            : item.status === "Pending"
                            ? "bg-warning text-dark"
                            : "bg-danger"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
