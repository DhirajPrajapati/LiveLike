import React, { memo, useCallback } from 'react'
import { Outlet } from 'react-router-dom'
import { useMediaQuery, useTheme } from '@mui/material'
import {
  Box,
  Container,
  Grid,
  IconButton,
  Badge,
  Button,
  Typography
} from 'components/common'
import {
  ShoppingCart as ShoppingCartIcon,
  FilterList as FilterListIcon,
  Menu as MenuIcon
} from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectCategories,
  selectSelectedCategory,
  selectPriceRange,
  selectFilters,
  selectSortBy,
  setSelectedCategory,
  setSortBy,
  setFilters,
  resetFilters
} from 'store/slices/product.slice'
import {
  selectCartItemsCount,
  openCart
} from 'store/slices/cart.slice'
import CategorySidebarComponent from 'components/product/CategorySidebarComponent'
import PriceFilterComponent from 'components/product/PriceFilterComponent'
import MobileFilterDrawer from 'components/product/MobileFilterDrawer'
import ShoppingCartDrawer from 'components/cart/ShoppingCartDrawer'

const MainLayout = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const dispatch = useDispatch()

  // Selectors
  const categories = useSelector(selectCategories)
  const selectedCategory = useSelector(selectSelectedCategory)
  const priceRange = useSelector(selectPriceRange)
  const filters = useSelector(selectFilters)
  const sortBy = useSelector(selectSortBy)
  const cartCount = useSelector(selectCartItemsCount)

  // State for mobile filter drawer
  const [mobileFilterOpen, setMobileFilterOpen] = React.useState(false)

  // Handlers
  const handleCategorySelect = useCallback((category) => {
    dispatch(setSelectedCategory(category))
  }, [dispatch])

  const handleSortChange = useCallback((newSortBy) => {
    dispatch(setSortBy(newSortBy))
  }, [dispatch])

  const handlePriceFilterChange = useCallback((newRange) => {
    dispatch(setFilters({
      minPrice: newRange[0],
      maxPrice: newRange[1]
    }))
  }, [dispatch])

  const handlePriceFilterReset = useCallback(() => {
    dispatch(setFilters({
      minPrice: priceRange.min,
      maxPrice: priceRange.max
    }))
  }, [dispatch, priceRange])

  const handleResetAllFilters = useCallback(() => {
    dispatch(resetFilters())
  }, [dispatch])

  const handleCartClick = useCallback(() => {
    dispatch(openCart())
  }, [dispatch])

  const handleMobileFilterOpen = useCallback(() => {
    setMobileFilterOpen(true)
  }, [])

  const handleMobileFilterClose = useCallback(() => {
    setMobileFilterOpen(false)
  }, [])

  const showDiscountSort = selectedCategory === 'all'

  return (
    <Box 
      sx={{ 
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100vw',
        bgcolor: 'background.default',
        overflow: 'hidden'
      }}
    >
      {/* Header */}
      <Box
        sx={{
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'grey.200',
          zIndex: 1100,
          flexShrink: 0
        }}
      >
        <Container maxWidth="xl">
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            py={2}
            gap={2}
          >
            {/* Left: Categories (Desktop) or Menu (Mobile) */}
            {!isMobile ? (
              <Box display="flex" alignItems="center" gap={1}>
                <Box
                  component="svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  sx={{ color: 'primary.main' }}
                >
                  <path
                    d="M4 6h16M4 12h16M4 18h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </Box>
                <Typography variant="h6" fontWeight={600} color="text.primary">
                  Categories
                </Typography>
              </Box>
            ) : (
              <IconButton
                onClick={handleMobileFilterOpen}
                sx={{
                  bgcolor: 'grey.100',
                  '&:hover': {
                    bgcolor: 'grey.200'
                  }
                }}
              >
                <MenuIcon />
              </IconButton>
            )}

            {/* Right: Cart */}
            <IconButton
              onClick={handleCartClick}
              sx={{
                position: 'relative',
                '&:hover': {
                  bgcolor: 'grey.50'
                }
              }}
            >
              <Badge badgeContent={cartCount} color="primary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Box>
        </Container>
      </Box>

      {/* Main Content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Container maxWidth="xl" sx={{ py: 4, flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Grid container spacing={3} sx={{ flex: 1, overflow: 'hidden' }}>
          {/* Sidebar - Desktop only */}
          {!isMobile && (
            <Grid item xs={12} md={3} sx={{ height: '100%', overflow: 'hidden' }}>
              <Box
                sx={{
                  height: '100%',
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  pr: 1,
                  '&::-webkit-scrollbar': {
                    display: 'none'
                  },
                  msOverflowStyle: 'none',
                  scrollbarWidth: 'none'
                }}
              >
                {/* Categories */}
                <CategorySidebarComponent
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onCategorySelect={handleCategorySelect}
                />

                {/* Price Filter */}
                <Box mt={3}>
                  <Box
                    sx={{
                      bgcolor: 'background.paper',
                      borderRadius: 2,
                      boxShadow: 1
                    }}
                  >
                    <PriceFilterComponent
                      minPrice={priceRange.min}
                      maxPrice={priceRange.max}
                      currentRange={[filters.minPrice, filters.maxPrice]}
                      onFilterChange={handlePriceFilterChange}
                      onReset={handlePriceFilterReset}
                    />
                  </Box>
                </Box>

              </Box>
            </Grid>
          )}

          {/* Main Content Area */}
          <Grid item xs={12} md={isMobile ? 12 : 9} sx={{ height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <Box 
              sx={{ 
                flex: 1, 
                overflowY: 'auto', 
                overflowX: 'hidden',
                '&::-webkit-scrollbar': {
                  display: 'none'
                },
                msOverflowStyle: 'none',
                scrollbarWidth: 'none'
              }}
              py={2}
            >
              <Outlet />
            </Box>
          </Grid>
        </Grid>
        </Container>
      </Box>

      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        open={mobileFilterOpen}
        onClose={handleMobileFilterClose}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        showDiscountSort={showDiscountSort}
        priceRange={priceRange}
        currentPriceRange={[filters.minPrice, filters.maxPrice]}
        onPriceChange={handlePriceFilterChange}
        onPriceReset={handlePriceFilterReset}
        onResetAll={handleResetAllFilters}
      />

      {/* Shopping Cart Drawer */}
      <ShoppingCartDrawer />
    </Box>
  )
}

MainLayout.displayName = 'MainLayout'

export default memo(MainLayout)

