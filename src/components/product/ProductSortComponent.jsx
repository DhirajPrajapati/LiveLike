import React, { memo } from 'react'
import { FormControl, Select, MenuItem } from '@mui/material'
import { Box, Typography } from 'components/common'
import { Sort as SortIcon } from '@mui/icons-material'
import PropTypes from 'prop-types'

const ProductSortComponent = ({ sortBy, onSortChange, showDiscountSort = false }) => {
  const handleChange = (event) => {
    onSortChange(event.target.value)
  }

  return (
    <FormControl fullWidth size="small">
      <Select
        value={sortBy}
        onChange={handleChange}
        displayEmpty
        sx={{
          backgroundColor: 'white',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'grey.300'
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'grey.400'
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'primary.main',
            borderWidth: '1px'
          },
          '& .MuiSelect-select': {
            py: 1.5,
            fontSize: '0.875rem',
            fontWeight: 500
          }
        }}
      >
        <MenuItem value="default">
          <Typography variant="body2">Default Sorting</Typography>
        </MenuItem>
        <MenuItem value="price-asc">
          <Typography variant="body2">Price: Low to High</Typography>
        </MenuItem>
        <MenuItem value="price-desc">
          <Typography variant="body2">Price: High to Low</Typography>
        </MenuItem>
        {showDiscountSort && (
          <MenuItem value="discount-desc">
            <Typography variant="body2">Discount: High to Low</Typography>
          </MenuItem>
        )}
      </Select>
    </FormControl>
  )
}

ProductSortComponent.propTypes = {
  sortBy: PropTypes.oneOf(['default', 'price-asc', 'price-desc', 'discount-desc']).isRequired,
  onSortChange: PropTypes.func.isRequired,
  showDiscountSort: PropTypes.bool
}

ProductSortComponent.defaultProps = {
  showDiscountSort: false
}

ProductSortComponent.displayName = 'ProductSortComponent'

export default memo(ProductSortComponent)

