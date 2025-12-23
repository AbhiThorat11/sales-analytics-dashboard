import { apiSlice } from "./apiSlice";

export const analyticsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSummary: builder.query({ query: () => "/analytics/summary" }),
    getMonthlySales: builder.query({ query: () => "/analytics/monthly" }),
    getCategorySales: builder.query({ query: () => "/analytics/category" })
  })
});

export const {
  useGetSummaryQuery,
  useGetMonthlySalesQuery,
  useGetCategorySalesQuery
} = analyticsApi;
