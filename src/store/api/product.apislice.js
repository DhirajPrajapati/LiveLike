import { baseApi } from './baseApi'
import { parseProductsResponse, parseCategoriesResponse, parseProductResponse } from 'store/parsers/product.parsers'

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all products
    getProducts: builder.query({
      query: () => '/products',
      transformResponse: parseProductsResponse,
      providesTags: ['Product']
    }),
    
    // Get product by ID
    getProductById: builder.query({
      query: (id) => `/products/${id}`,
      transformResponse: parseProductResponse,
      providesTags: (result, error, id) => [{ type: 'Product', id }]
    }),
    
    // Get all categories
    getCategories: builder.query({
      query: () => '/products/categories',
      transformResponse: parseCategoriesResponse,
      providesTags: ['Category']
    }),
    
    // Get products by category
    getProductsByCategory: builder.query({
      query: (category) => `/products/category/${category}`,
      transformResponse: parseProductsResponse,
      providesTags: ['Product']
    })
  })
})

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery
} = productApi

export default productApi

