import React, { memo } from 'react'
import { Drawer, Divider } from '@mui/material'
import { Box, Typography, IconButton, Button } from 'components/common'
import {
  Close as CloseIcon,
  FilterList as FilterListIcon
} from '@mui/icons-material'
import PropTypes from 'prop-types'
import CategoryListComponent from './CategoryListComponent'
import PriceFilterComponent from './PriceFilterComponent'
import ProductSortComponent from './ProductSortComponent'

const MobileFilterDrawer = ({
  open,
  onClose,
  categories,
  selectedCategory,
  onCategorySelect,
  priceRange,
  currentPriceRange,
  onPriceChange,
  onPriceReset,
  sortBy,
  onSortChange,
  showDiscountSort,
  onApplyFilters,
  onResetAll
}) => {
  const handleApply = () => {
    onApplyFilters?.()
    onClose()
  }

  const handleReset = () => {
    onResetAll?.()
  }

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          maxHeight: '85vh',
          pb: 2
        }
      }}
    >
      <Box sx={{ width: '100%', p: 3 }}>
        {/* Header */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          mb={2}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <FilterListIcon color="primary" />
            <Typography variant="h6" fontWeight={700}>
              Filters & Sort
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Sort */}
        <Box mb={3}>
          <Typography variant="subtitle2" gutterBottom fontWeight={600} color="grey.700">
            Sort By
          </Typography>
          <ProductSortComponent
            sortBy={sortBy}
            onSortChange={onSortChange}
            showDiscountSort={showDiscountSort}
          />
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Categories */}
        <Box mb={3}>
          <Typography variant="subtitle2" gutterBottom fontWeight={600} color="grey.700">
            Categories
          </Typography>
          <CategoryListComponent
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={onCategorySelect}
          />
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Price Range */}
        <Box mb={3}>
          <PriceFilterComponent
            minPrice={priceRange.min}
            maxPrice={priceRange.max}
            currentRange={currentPriceRange}
            onFilterChange={onPriceChange}
            onReset={onPriceReset}
          />
        </Box>

        {/* Action Buttons */}
        <Box display="flex" gap={2} mt={4}>
          <Button
            variant="outlined"
            fullWidth
            onClick={handleReset}
            sx={{
              py: 1.5,
              fontWeight: 600,
              borderColor: 'grey.300',
              color: 'grey.700',
              '&:hover': {
                borderColor: 'grey.400',
                backgroundColor: 'grey.50'
              }
            }}
          >
            Reset All
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={handleApply}
            sx={{
              py: 1.5,
              fontWeight: 600,
              background: 'linear-gradient(135deg, #9333EA 0%, #EC4899 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #7E22CE 0%, #DB2777 100%)'
              }
            }}
          >
            Apply Filters
          </Button>
        </Box>
      </Box>
    </Drawer>
  )
}

MobileFilterDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  categories: PropTypes.array.isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onCategorySelect: PropTypes.func.isRequired,
  priceRange: PropTypes.shape({
    min: PropTypes.number.isRequired,
    max: PropTypes.number.isRequired
  }).isRequired,
  currentPriceRange: PropTypes.arrayOf(PropTypes.number).isRequired,
  onPriceChange: PropTypes.func.isRequired,
  onPriceReset: PropTypes.func.isRequired,
  sortBy: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
  showDiscountSort: PropTypes.bool,
  onApplyFilters: PropTypes.func,
  onResetAll: PropTypes.func
}

MobileFilterDrawer.displayName = 'MobileFilterDrawer'

export default memo(MobileFilterDrawer)

