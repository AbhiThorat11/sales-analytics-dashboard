import MonthlySalesChart from "../components/MonthlySalesChart";
import CategoryPieChart from "../components/CategoryPieChart";
import "../styles/analytics.css";

export default function Analytics() {
  return (
    <div className="analytics-wrapper">
      <div className="analytics-header">
        <h2>Analytics</h2>
        <p>Sales performance overview</p>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card full">
          <h3>Monthly Sales</h3>
          <MonthlySalesChart />
        </div>

        <div className="analytics-card half">
          <h3>Category Split</h3>
          <CategoryPieChart />
        </div>
      </div>
    </div>
  );
}
