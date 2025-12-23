import { DollarSign, ShoppingCart, Clock } from "lucide-react";
import {
  useGetSummaryQuery
} from "../features/api/analyticsApi";
import MonthlySalesChart from "../components/MonthlySalesChart";
import CategoryPieChart from "../components/CategoryPieChart";
import "../styles/cards.css";
import "../styles/dashboard.css";

export default function Dashboard() {
  const { data } = useGetSummaryQuery();

  return (
    <>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon"><DollarSign /></div>
          <div>
            <div className="kpi-title">Total Sales</div>
            <div className="kpi-value">₹{data?.data?.totalSales ?? "—"}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon"><ShoppingCart /></div>
          <div>
            <div className="kpi-title">Orders</div>
            <div className="kpi-value">{data?.data?.orders ?? "—"}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon"><Clock /></div>
          <div>
            <div className="kpi-title">Pending</div>
            <div className="kpi-value">₹{data?.data?.pendingPayments ?? "—"}</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="chart-card">
          <h3>Monthly Sales</h3>
          <MonthlySalesChart />
        </div>
        <div className="chart-card">
          <h3>Category Split</h3>
          <CategoryPieChart />
        </div>
      </div>
    </>
  );
}
