export default function SalesFilters({ filters, setFilters }) {
  return (
    <div className="filters">
      <select
        onChange={(e) => setFilters(f => ({ ...f, category: e.target.value }))}
      >
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Food">Food</option>
        <option value="Furniture">Furniture</option>
      </select>

      <select
        onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))}
      >
        <option value="">All Status</option>
        <option value="paid">Paid</option>
        <option value="pending">Pending</option>
      </select>

      <input
        type="date"
        onChange={(e) => setFilters(f => ({ ...f, from: e.target.value }))}
      />

      <input
        type="date"
        onChange={(e) => setFilters(f => ({ ...f, to: e.target.value }))}
      />
    </div>
  );
}
