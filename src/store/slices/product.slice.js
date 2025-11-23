import { createSlice, createSelector } from '@reduxjs/toolkit'
import { getDiscountedPrice, calculateDiscount } from 'utils/product.utils'

const initialState = {
  products: [],
  categories: [],
  selectedCategory: 'all',
  sortBy: 'default',
  priceRange: {
    min: 0,
    max: 10000
  },
  filters: {
    minPrice: 0,
    maxPrice: 10000,
    category: 'all',
    searchQuery: ''
  },
  loading: false,
  error: null
}

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload
    },
    
    setCategories: (state, action) => {
      state.categories = action.payload
    },
    
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
      state.filters.category = action.payload
    },
    
    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },
    
    setPriceRange: (state, action) => {
      state.priceRange = action.payload
    },
    
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    
    resetFilters: (state) => {
      state.filters = {
        minPrice: state.priceRange.min,
        maxPrice: state.priceRange.max,
        category: 'all',
        searchQuery: ''
      }
      state.selectedCategory = 'all'
      state.sortBy = 'default'
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    
    setError: (state, action) => {
      state.error = action.payload
    },
    
    clearError: (state) => {
      state.error = null
    }
  }
})

// Export actions
export const {
  setProducts,
  setCategories,
  setSelectedCategory,
  setSortBy,
  setPriceRange,
  setFilters,
  resetFilters,
  setLoading,
  setError,
  clearError
} = productSlice.actions

// Basic selectors
export const selectProducts = (state) => state.product.products
export const selectCategories = (state) => state.product.categories
export const selectSelectedCategory = (state) => state.product.selectedCategory
export const selectSortBy = (state) => state.product.sortBy
export const selectPriceRange = (state) => state.product.priceRange
export const selectFilters = (state) => state.product.filters
export const selectLoading = (state) => state.product.loading
export const selectError = (state) => state.product.error

// Memoized selectors
export const selectFilteredProducts = createSelector(
  [selectProducts, selectFilters, selectSortBy],
  (products, filters, sortBy) => {
    // First, filter products
    let filtered = products.filter(product => {
      // Category filter
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false
      }
      
      // Price range filter - use discounted price for comparison
      const discountedPrice = getDiscountedPrice(product.price, product.category)
      if (discountedPrice < filters.minPrice || discountedPrice > filters.maxPrice) {
        return false
      }
      
      // Search query filter
      if (filters.searchQuery && !product.name.toLowerCase().includes(filters.searchQuery.toLowerCase())) {
        return false
      }
      
      return true
    })
    
    // Then, sort products
    if (sortBy === 'price-asc') {
      filtered = [...filtered].sort((a, b) => {
        const priceA = getDiscountedPrice(a.price, a.category)
        const priceB = getDiscountedPrice(b.price, b.category)
        return priceA - priceB
      })
    } else if (sortBy === 'price-desc') {
      filtered = [...filtered].sort((a, b) => {
        const priceA = getDiscountedPrice(a.price, a.category)
        const priceB = getDiscountedPrice(b.price, b.category)
        return priceB - priceA
      })
    } else if (sortBy === 'discount-desc') {
      filtered = [...filtered].sort((a, b) => {
        const discountA = calculateDiscount(a.category)
        const discountB = calculateDiscount(b.category)
        return discountB - discountA
      })
    }
    
    return filtered
  }
)

export const selectProductsByCategory = createSelector(
  [selectProducts, (state, category) => category],
  (products, category) => {
    if (category === 'all') return products
    return products.filter(product => product.category === category)
  }
)

export const selectCategoryCount = createSelector(
  [selectProducts],
  (products) => {
    const counts = {}
    products.forEach(product => {
      counts[product.category] = (counts[product.category] || 0) + 1
    })
    return counts
  }
)

export default productSlice.reducer

