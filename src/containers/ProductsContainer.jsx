import React, { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, useMediaQuery, useTheme, Skeleton } from '@mui/material'
import { Box, Grid, Typography, Button } from 'components/common'
import {
  SearchOff as SearchOffIcon,
  FilterAlt as FilterAltIcon
} from '@mui/icons-material'
import {
  selectFilteredProducts,
  setProducts,
  setCategories as setCategoriesInStore,
  setPriceRange,
  setFilters,
  resetFilters
} from 'store/slices/product.slice'
import {
  addToCart,
  openCart
} from 'store/slices/cart.slice'
import { useGetProductsQuery, useGetCategoriesQuery } from 'store/api/product.apislice'
import ProductCardComponent from 'components/product/ProductCardComponent'
import ProductQuickViewModal from 'components/product/ProductQuickViewModal'

const ProductsContainer = () => {
  // States, refs, selectors, RTK Query hooks
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  
  const dispatch = useDispatch()
  const products = useSelector(selectFilteredProducts)

  // RTK Query hooks
  const { data: productsData, isLoading: productsLoading, error: productsError } = useGetProductsQuery()
  const { data: categoriesData, isLoading: categoriesLoading } = useGetCategoriesQuery()

  // useEffect hooks
  useEffect(() => {
    if (productsData && productsData.length > 0) {
      dispatch(setProducts(productsData))
      
      // Calculate dynamic price range
      const prices = productsData.map(p => p.price)
      const minPrice = Math.floor(Math.min(...prices))
      const maxPrice = Math.ceil(Math.max(...prices))
      
      dispatch(setPriceRange({ min: minPrice, max: maxPrice }))
      dispatch(setFilters({ minPrice, maxPrice }))
    }
  }, [productsData, dispatch])

  useEffect(() => {
    if (categoriesData && categoriesData.length > 0) {
      // Calculate product counts per category
      const categoriesWithCounts = categoriesData.map(cat => {
        const count = productsData?.filter(p => p.category === cat.slug).length || 0
        return { ...cat, count }
      })
      dispatch(setCategoriesInStore(categoriesWithCounts))
    }
  }, [categoriesData, productsData, dispatch])

  // Other functions and logic
  const handleAddToCart = useCallback((product) => {
    dispatch(addToCart(product))
    dispatch(openCart())
  }, [dispatch])

  const handleQuickView = useCallback((product) => {
    setSelectedProduct(product)
    setQuickViewOpen(true)
  }, [])

  const handleQuickViewClose = useCallback(() => {
    setQuickViewOpen(false)
    setTimeout(() => setSelectedProduct(null), 300)
  }, [])

  const handleResetFilters = useCallback(() => {
    dispatch(resetFilters())
  }, [dispatch])

  // Loading skeleton
  const LoadingSkeleton = () => (
    <Grid container spacing={3}>
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item}>
          <Box>
            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2, mb: 2 }} />
            <Skeleton variant="text" height={30} width="80%" />
            <Skeleton variant="text" height={20} width="60%" />
            <Skeleton variant="text" height={25} width="40%" />
          </Box>
        </Grid>
      ))}
    </Grid>
  )

  // Return/rendering
  if (productsError) {
    return (
      <Alert severity="error">
        Error loading products: {productsError.message || 'Something went wrong'}
      </Alert>
    )
  }

  return (
    <Box>
      {/* Products Grid */}
      {productsLoading || categoriesLoading ? (
        <LoadingSkeleton />
      ) : products.length === 0 ? (
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          textAlign="center"
          sx={{
            bgcolor: 'background.paper',
            borderRadius: 3,
            p: 4,
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            minHeight: '500px'
          }}
        >
          {/* Icon */}
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              bgcolor: 'grey.100',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3
            }}
          >
            <SearchOffIcon sx={{ fontSize: 60, color: 'grey.400' }} />
          </Box>

          {/* Title */}
          <Typography 
            variant="h5" 
            fontWeight={700}
            color="text.primary" 
            gutterBottom
            sx={{ mb: 1 }}
          >
            No products found
          </Typography>

          {/* Description */}
          <Typography 
            variant="body1" 
            color="text.secondary" 
            sx={{ mb: 4, maxWidth: 400 }}
          >
            We couldn't find any products matching your current filters. Try adjusting your filters or browse all categories.
          </Typography>

          {/* Reset Button */}
          <Button
            variant="contained"
            size="large"
            startIcon={<FilterAltIcon />}
            onClick={handleResetFilters}
            sx={{
              px: 4,
              py: 1.5,
              fontWeight: 600,
              background: 'linear-gradient(135deg, #9333EA 0%, #EC4899 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #7E22CE 0%, #DB2777 100%)',
                transform: 'translateY(-2px)',
                boxShadow: 4
              },
              transition: 'all 0.2s ease-in-out'
            }}
          >
            Reset All Filters
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={product.id}
            >
              <ProductCardComponent
                product={product}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickView}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Quick View Modal */}
      <ProductQuickViewModal
        open={quickViewOpen}
        onClose={handleQuickViewClose}
        product={selectedProduct}
      />
    </Box>
  )
}

export default ProductsContainer
