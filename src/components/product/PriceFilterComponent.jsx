import React, { memo, useState, useEffect } from 'react'
import { Slider } from '@mui/material'
import { Box, Typography, Button } from 'components/common'
import PropTypes from 'prop-types'
import { formatCurrency } from 'utils/currency.utils'

const PriceFilterComponent = ({
  minPrice,
  maxPrice,
  currentRange,
  onFilterChange,
  onReset
}) => {
  const [value, setValue] = useState(currentRange || [minPrice, maxPrice])

  // Sync local state with prop changes (e.g., when filters are reset)
  useEffect(() => {
    setValue(currentRange || [minPrice, maxPrice])
  }, [currentRange, minPrice, maxPrice])

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  const handleChangeCommitted = (event, newValue) => {
    onFilterChange(newValue)
  }

  const handleReset = () => {
    setValue([minPrice, maxPrice])
    onReset()
  }

  return (
    <Box sx={{ p: 2.5 }}>
      <Typography variant="h6" gutterBottom fontWeight={700}>
        Price Range
      </Typography>
      
      <Box sx={{ px: 1, mt: 3, mb: 2 }}>
        <Slider
          value={value}
          onChange={handleChange}
          onChangeCommitted={handleChangeCommitted}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => formatCurrency(value)}
          min={minPrice}
          max={maxPrice}
          sx={{
            '& .MuiSlider-thumb': {
              width: 20,
              height: 20
            }
          }}
        />
      </Box>
      
      <Box display="flex" justifyContent="space-between" alignItems="center" mt={3}>
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          {formatCurrency(value[0])} - {formatCurrency(value[1])}
        </Typography>
        
        <Button
          size="small"
          onClick={handleReset}
          variant="outlined"
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600
          }}
        >
          Reset
        </Button>
      </Box>
    </Box>
  )
}

PriceFilterComponent.propTypes = {
  minPrice: PropTypes.number.isRequired,
  maxPrice: PropTypes.number.isRequired,
  currentRange: PropTypes.arrayOf(PropTypes.number),
  onFilterChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired
}

PriceFilterComponent.displayName = 'PriceFilterComponent'

export default memo(PriceFilterComponent)

