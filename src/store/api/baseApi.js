import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseUrl = 'https://fakestoreapi.com'

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      headers.set('content-type', 'application/json')
      return headers
    }
  }),
  tagTypes: ['Product', 'Category'],
  endpoints: () => ({})
})

export default baseApi

