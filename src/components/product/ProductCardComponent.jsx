import React, { memo } from 'react'
import { CardContent, CardMedia } from '@mui/material'
import { Card, Typography, Box, Button, IconButton } from 'components/common'
import { ShoppingCart as ShoppingCartIcon } from '@mui/icons-material'
import PropTypes from 'prop-types'
import { formatCurrency } from 'utils/currency.utils'
import { getProductPriceInfo, hasDiscount } from 'utils/product.utils'

const ProductCardComponent = ({ product, onAddToCart, onQuickView }) => {
  const priceInfo = getProductPriceInfo(product.price, product.category)
  const showDiscount = hasDiscount(product.category)

  const handleAddToCart = (e) => {
    e.stopPropagation()
    onAddToCart?.(product)
  }

  const handleCardClick = () => {
    onQuickView?.(product)
  }

  // Determine badge type (New or Sale)
  const showNewBadge = product.id % 3 === 0 // Example: every 3rd product is "New"
  const showSaleBadge = showDiscount

  return (
    <Card
      onClick={handleCardClick}
      sx={{
        cursor: 'pointer',
        border: '1px solid',
        borderColor: 'grey.200',
        borderRadius: 3,
        transition: 'all 0.3s ease-in-out',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': {
          boxShadow: '0 8px 24px rgba(147, 51, 234, 0.12)',
          transform: 'translateY(-4px)',
          borderColor: 'primary.light',
          '& .product-image': {
            transform: 'scale(1.1)'
          }
        }
      }}
    >
      {/* Product Image with Badge */}
      <Box
        sx={{
          position: 'relative',
          paddingTop: '75%',
          backgroundColor: '#F9FAFB',
          overflow: 'hidden',
          borderRadius: '12px 12px 0 0'
        }}
      >
        {/* Badge */}
        {(showNewBadge || showSaleBadge) && (
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              zIndex: 2,
              px: 1.5,
              py: 0.5,
              borderRadius: 2,
              bgcolor: showSaleBadge ? '#EC4899' : '#9333EA',
              color: 'white',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}
          >
            {showSaleBadge ? 'Sale' : 'New'}
          </Box>
        )}

        <CardMedia
          component="img"
          image={product.image || '/placeholder.jpg'}
          alt={product.name}
          className="product-image"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            padding: 3,
            transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        />
      </Box>

      {/* Product Details */}
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
        {/* Product Name */}
        <Typography
          variant="h6"
          component="h3"
          sx={{
            mb: 1,
            fontSize: '1rem',
            fontWeight: 600,
            lineHeight: 1.4,
            height: '2.8em',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            color: 'grey.900'
          }}
        >
          {product.name}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            height: '4.2em',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            fontSize: '0.875rem',
            lineHeight: 1.4,
            wordBreak: 'break-word'
          }}
        >
          {product.description}
        </Typography>

        {/* Price */}
        <Box sx={{ mt: 'auto' }}>
          {showDiscount ? (
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  fontSize: '1.25rem'
                }}
              >
                {formatCurrency(priceInfo.finalPrice)}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textDecoration: 'line-through',
                  color: 'grey.500',
                  fontSize: '0.875rem'
                }}
              >
                {formatCurrency(priceInfo.originalPrice)}
              </Typography>
            </Box>
          ) : (
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: 'primary.main',
                fontSize: '1.25rem',
                mb: 2
              }}
            >
              {formatCurrency(product.price)}
            </Typography>
          )}

          {/* Add to Cart Button */}
          <Button
            variant="contained"
            fullWidth
            startIcon={<ShoppingCartIcon />}
            onClick={handleAddToCart}
            sx={{
              py: 1,
              fontWeight: 600,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #9333EA 0%, #EC4899 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #7E22CE 0%, #DB2777 100%)',
                transform: 'translateY(-2px)',
                boxShadow: 3
              },
              transition: 'all 0.2s ease-in-out'
            }}
          >
            Add to Cart
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

ProductCardComponent.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string,
    description: PropTypes.string,
    inStock: PropTypes.bool,
    rating: PropTypes.number,
    reviews: PropTypes.number
  }).isRequired,
  onAddToCart: PropTypes.func,
  onQuickView: PropTypes.func
}

ProductCardComponent.displayName = 'ProductCardComponent'

export default memo(ProductCardComponent)

