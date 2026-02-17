import { createBaseApi } from './base-api'

// Example API - replace with your actual API
export const exampleApi = createBaseApi('exampleApi').injectEndpoints({
  endpoints: (builder) => ({
    // Example endpoint - returns mock data for template
    getExampleData: builder.query<{ data: string; message: string }, void>({
      providesTags: ['Data'],
      // For template purposes, return mock data if API is not available
      async queryFn(arg, _queryApi, _extraOptions, fetchWithBQ) {
        try {
          const result = await fetchWithBQ({
            url: '/example',
            method: 'GET',
          });
          if (result.error) {
            // Return mock data if API fails (for template)
            return { data: { data: 'mock', message: 'This is mock data. Configure your API in .env.local' } };
          }
          return { data: result.data as { data: string; message: string } };
        } catch (error) {
          // Return mock data on error (for template)
          return { data: { data: 'mock', message: 'This is mock data. Configure your API in .env.local' } };
        }
      },
    }),
  }),
})

export const { useGetExampleDataQuery } = exampleApi
