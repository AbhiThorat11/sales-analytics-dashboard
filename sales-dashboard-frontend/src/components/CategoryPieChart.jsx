import ReactECharts from "echarts-for-react";
import { useGetCategorySalesQuery } from "../features/api/analyticsApi";

export default function CategoryPieChart() {
  const { data, isLoading, isError } = useGetCategorySalesQuery();

  if (isLoading) return <p>Loading categories…</p>;
  if (isError || !data?.data?.length) {
    return <p>No category data</p>;
  }

  const option = {
    tooltip: { trigger: "item" },
    legend: { bottom: 0 },
    series: [
      {
        type: "pie",
        radius: ["35%", "65%"],
        data: data.data.map((item) => ({
          name: item.category,
          value: Number(item.total)
        })),
        label: { formatter: "{b}: {d}%" }
      }
    ]
  };

  return (
  <div style={{ display: "flex", justifyContent: "center" }}>
    <ReactECharts option={option} style={{ height: 300, width: 320 }} />
  </div>
);
}
