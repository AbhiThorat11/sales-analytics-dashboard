import { apiSlice } from "./apiSlice";

export const salesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    // GET /sales?filters
    getSales: builder.query({
      query: (filters) => ({
        url: "/sales",
        params: filters
      }),
      providesTags: ["Sales"]
    }),

    // GET /sales/recent
    getRecentSales: builder.query({
      query: () => "/sales/recent",
      providesTags: ["Sales"]
    }),

    // POST /sales
    addSale: builder.mutation({
      query: (body) => ({
        url: "/sales",
        method: "POST",
        body
      }),
      invalidatesTags: ["Sales"]
    })

  })
});

export const {
  useGetSalesQuery,
  useGetRecentSalesQuery,
  useAddSaleMutation
} = salesApi;
