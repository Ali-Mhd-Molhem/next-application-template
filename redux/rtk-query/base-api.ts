import { createApi, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react'
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Get base URL from environment
const getBaseUrl = (): string => {
  return process.env.NEXT_PUBLIC_API_HOST || 'https://api.example.com'
}

// Custom base query
export const createBaseQuery = (): BaseQueryFn<
  {
    url: string
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
    params?: unknown
    headers?: Record<string, string>
    body?: unknown
  },
  unknown,
  FetchBaseQueryError
> => {
  const baseUrl = getBaseUrl()

  const baseQuery = fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      // Add common headers here
      headers.set('Content-Type', 'application/json')
      return headers
    },
  })

  return async (args, api, extraOptions) => {
    const { url, method = 'POST', params, headers: customHeaders, body } = args

    const formattedArgs: FetchArgs = {
      url,
      method,
      headers: customHeaders,
    }

    // Add body for POST/PUT requests
    if (method === 'POST' || method === 'PUT') {
      formattedArgs.body = body || params || {}
    } else if (method === 'GET' && params) {
      // Add query parameters for GET requests
      const searchParams = new URLSearchParams()
      Object.entries(params as Record<string, unknown>).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, String(value))
        }
      })
      formattedArgs.url = `${url}?${searchParams.toString()}`
    }

    const result = await baseQuery(formattedArgs, api, extraOptions)

    // Handle API errors
    if (result.data && typeof result.data === 'object') {
      const response = result.data as Record<string, unknown>
      const code = response.code ?? response.Code

      if (code && code !== '0' && code !== 0) {
        const errorMessage = String(response.msg || response.message || response.Message || 'An error occurred')
        return {
          error: {
            status: 'CUSTOM_ERROR',
            data: response,
            error: errorMessage,
          } as FetchBaseQueryError,
        }
      }
    }

    return result
  }
}

// Base API configuration
export const createBaseApi = (reducerPath: string) => {
  return createApi({
    reducerPath,
    baseQuery: createBaseQuery(),
    tagTypes: ['User', 'Data'],
    endpoints: () => ({}),
  })
}
