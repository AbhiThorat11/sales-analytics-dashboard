import { useState } from "react";
import { useGetSalesQuery } from "../features/api/salesApi";
import "../styles/tables.css";

export default function Sales() {
  const [draft, setDraft] = useState({
    category: "",
    payment_status: "",
    from: "",
    to: ""
  });

  const [filters, setFilters] = useState({});

  const { data, isLoading } = useGetSalesQuery(filters);

  const onChange = (e) => {
    setDraft({ ...draft, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    if ((draft.from && !draft.to) || (!draft.from && draft.to)) {
      alert("Please select both From and To dates");
      return;
    }

    // remove empty values
    const cleaned = Object.fromEntries(
      Object.entries(draft).filter(([_, v]) => v !== "")
    );

    setFilters(cleaned);
  };

  const resetFilters = () => {
    setDraft({
      category: "",
      payment_status: "",
      from: "",
      to: ""
    });
    setFilters({});
  };

  // ✅ CSV EXPORT
  const exportCSV = async () => {
  try {
    const token = localStorage.getItem("auth")
      ? JSON.parse(localStorage.getItem("auth")).token
      : null;

    if (!token) {
      alert("Please login again");
      return;
    }

    // Build query string from applied filters
    const params = new URLSearchParams(filters || {}).toString();

    const response = await fetch(
      `http://localhost:5000/api/sales/export?${params}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!response.ok) throw new Error("Export failed");

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "sales-report.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error(err);
    alert("Failed to export CSV");
  }
};

  return (
    <div className="sales-page">
      {/* HEADER */}
      <div className="sales-header">
        <h2>Sales</h2>
        <button className="btn-outline" onClick={exportCSV}>
          Export CSV
        </button>
      </div>

      {/* FILTERS */}
      <div className="filter-card">
        <select name="category" value={draft.category} onChange={onChange}>
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Food">Food</option>
          <option value="Furniture">Furniture</option>
          <option value="Clothing">Clothing</option>
        </select>

        <select
          name="payment_status"
          value={draft.payment_status}
          onChange={onChange}
        >
          <option value="">All Status</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
        </select>

        <input type="date" name="from" value={draft.from} onChange={onChange} />
        <input type="date" name="to" value={draft.to} onChange={onChange} />

        <button className="btn-primary" onClick={applyFilters}>
          Apply
        </button>

        <button className="btn-secondary" onClick={resetFilters}>
          Reset
        </button>
      </div>

      {/* TABLE */}
      <div className="table-card">
        {isLoading && <p className="loading">Loading sales...</p>}

        {!isLoading && (
          <table className="sales-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {(!data || data.data.length === 0) && (
                <tr>
                  <td colSpan="4" className="empty">
                    No sales found
                  </td>
                </tr>
              )}

              {data?.data?.map((sale) => (
                <tr key={sale.id}>
                  <td className="capitalize">{sale.category}</td>
                  <td>₹{Number(sale.amount).toFixed(2)}</td>
                  <td>
                    <span className={`badge ${sale.payment_status}`}>
                      {sale.payment_status}
                    </span>
                  </td>
                  <td>
                    {new Date(sale.created_at).toLocaleDateString("en-GB")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
