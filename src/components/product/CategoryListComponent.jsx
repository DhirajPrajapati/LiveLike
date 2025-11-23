import React, { memo } from 'react'
import { Chip } from '@mui/material'
import { Box, Typography } from 'components/common'
import PropTypes from 'prop-types'

const CategoryListComponent = ({
  categories,
  selectedCategory,
  onCategorySelect
}) => {
  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Categories
      </Typography>
      
      <Box display="flex" flexWrap="wrap" gap={1}>
        <Chip
          label="All Categories"
          onClick={() => onCategorySelect('all')}
          color={selectedCategory === 'all' ? 'primary' : 'default'}
          sx={{
            cursor: 'pointer',
            '&:hover': {
              backgroundColor: selectedCategory === 'all' ? 'primary.dark' : 'grey.200'
            }
          }}
        />
        
        {categories.map((category) => (
          <Chip
            key={category.id}
            label={`${category.name} (${category.count || 0})`}
            onClick={() => onCategorySelect(category.slug || category.name)}
            color={selectedCategory === (category.slug || category.name) ? 'primary' : 'default'}
            sx={{
              cursor: 'pointer',
              '&:hover': {
                backgroundColor: selectedCategory === (category.slug || category.name) ? 'primary.dark' : 'grey.200'
              }
            }}
          />
        ))}
      </Box>
    </Box>
  )
}

CategoryListComponent.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      slug: PropTypes.string,
      count: PropTypes.number
    })
  ).isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onCategorySelect: PropTypes.func.isRequired
}

CategoryListComponent.displayName = 'CategoryListComponent'

export default memo(CategoryListComponent)

