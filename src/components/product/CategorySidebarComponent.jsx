import React, { memo } from 'react'
import { List, ListItem, ListItemButton, ListItemText, Divider } from '@mui/material'
import { Box, Typography } from 'components/common'
import { Layers as LayersIcon, ChevronRight as ChevronRightIcon } from '@mui/icons-material'
import PropTypes from 'prop-types'

const CategorySidebarComponent = ({ categories, selectedCategory, onCategorySelect }) => {
  return (
    <Box
      sx={{
        bgcolor: 'white',
        borderRadius: 2,
        boxShadow: 1,
        p: 2
      }}
    >
      {/* Header */}
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <LayersIcon sx={{ color: 'primary.main', fontSize: '1.5rem' }} />
        <Typography variant="h6" fontWeight={700}>
          Categories
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Category List */}
      <List sx={{ p: 0 }}>
        {/* All Categories */}
        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton
            selected={selectedCategory === 'all'}
            onClick={() => onCategorySelect('all')}
            sx={{
              borderRadius: 1,
              '&.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'white',
                '&:hover': {
                  bgcolor: 'primary.dark'
                }
              },
              '&:hover': {
                bgcolor: 'grey.100'
              }
            }}
          >
            <ListItemText 
              primary="All categories" 
              primaryTypographyProps={{
                fontWeight: selectedCategory === 'all' ? 700 : 500
              }}
            />
            <ChevronRightIcon fontSize="small" />
          </ListItemButton>
        </ListItem>

        {/* Individual Categories */}
        {categories.map((category) => (
          <ListItem key={category.id} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={selectedCategory === category.slug}
              onClick={() => onCategorySelect(category.slug)}
              sx={{
                borderRadius: 1,
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'primary.dark'
                  }
                },
                '&:hover': {
                  bgcolor: 'grey.100'
                }
              }}
            >
              <ListItemText 
                primary={category.name}
                primaryTypographyProps={{
                  fontWeight: selectedCategory === category.slug ? 700 : 500
                }}
              />
              <ChevronRightIcon fontSize="small" />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  )
}

CategorySidebarComponent.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      slug: PropTypes.string.isRequired,
      count: PropTypes.number
    })
  ).isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onCategorySelect: PropTypes.func.isRequired
}

CategorySidebarComponent.displayName = 'CategorySidebarComponent'

export default memo(CategorySidebarComponent)

