import ReactECharts from "echarts-for-react";
import { useGetMonthlySalesQuery } from "../features/api/analyticsApi";

export default function MonthlySalesChart() {
  const { data, isLoading, isError } = useGetMonthlySalesQuery();

  if (isLoading) return <p>Loading monthly sales…</p>;
  if (isError || !data?.data?.length) {
    return <p>No monthly sales data</p>;
  }

  const months = data.data.map((item) => item.month);
  const totals = data.data.map((item) => Number(item.total));

  const option = {
  tooltip: { trigger: "axis" },
  grid: { left: 40, right: 30, top: 20, bottom: 30 },
  xAxis: {
    type: "category",
    data: months,
    axisLine: { show: false },
    axisTick: { show: false }
  },
  yAxis: {
    type: "value",
    splitLine: {
      lineStyle: { color: "#e5e7eb" }
    }
  },
  series: [
    {
      data: totals,
      type: "line",
      smooth: true,
      symbolSize: 8,
      lineStyle: { width: 3 },
      areaStyle: { opacity: 0.15 }
    }
  ]
};

  return <ReactECharts option={option} style={{ height: 280 }} />;
}
