import React, { memo, useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Dialog,
  DialogContent,
  Chip,
  useMediaQuery,
  useTheme
} from '@mui/material'
import { IconButton, Box, Typography, Button } from 'components/common'
import {
  Close as CloseIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingCart as ShoppingCartIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon
} from '@mui/icons-material'
import PropTypes from 'prop-types'
import { formatCurrency } from 'utils/currency.utils'
import { getProductPriceInfo, hasDiscount } from 'utils/product.utils'
import { updateQuantity, openCart, selectProductQuantityInCart } from 'store/slices/cart.slice'

const ProductQuickViewModal = ({ open, onClose, product }) => {
  const dispatch = useDispatch()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  
  // Get current quantity in cart
  const cartQuantity = useSelector(state => 
    product ? selectProductQuantityInCart(state, product.id) : 0
  )
  
  const [quantity, setQuantity] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  
  // Update quantity when modal opens or cart quantity changes
  useEffect(() => {
    if (product) {
      setQuantity(cartQuantity > 0 ? cartQuantity : 1)
    }
  }, [cartQuantity, product])
  
  // Reset zoom when modal closes
  useEffect(() => {
    if (!open) {
      setZoom(1)
      setPosition({ x: 0, y: 0 })
    }
  }, [open])

  if (!product) return null

  const priceInfo = getProductPriceInfo(product.price, product.category)
  const showDiscount = hasDiscount(product.category)

  const handleIncrement = () => {
    setQuantity(prev => prev + 1)
  }

  const handleDecrement = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1))
  }

  const handleAddToCart = () => {
    // Update the quantity in cart (or add if not exists)
    dispatch(updateQuantity({ id: product.id, quantity, product }))
    dispatch(openCart())
    onClose()
  }

  // Zoom handlers
  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.5, 3))
  }

  const handleZoomOut = () => {
    setZoom(prev => {
      const newZoom = Math.max(prev - 0.5, 1)
      // Reset position when zoom reaches 1x
      if (newZoom === 1) {
        setPosition({ x: 0, y: 0 })
      }
      return newZoom
    })
  }

  const handleResetZoom = () => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
  }

  // Drag handlers
  const handleMouseDown = (e) => {
    if (zoom > 1) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      })
    }
  }

  const handleMouseMove = (e) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Reset zoom when modal closes
  const handleClose = () => {
    handleResetZoom()
    onClose()
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
      sx={{
        '& .MuiDialog-container': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        },
        '& .MuiBackdrop-root': {
          backgroundColor: 'rgba(0, 0, 0, 0.7)'
        }
      }}
      PaperProps={{
        sx: {
          borderRadius: isMobile ? 0 : 3,
          maxHeight: isMobile ? '100%' : '90vh',
          m: 'auto',
          position: 'relative'
        }
      }}
    >
      {/* Close Button */}
      <IconButton
        onClick={handleClose}
        sx={{
          position: 'absolute',
          right: 8,
          top: 8,
          zIndex: 1300,
          backgroundColor: 'white',
          boxShadow: 2,
          '&:hover': {
            backgroundColor: 'grey.100'
          }
        }}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent sx={{ p: 0 }}>
        <Box
          display="flex"
          flexDirection={{ xs: 'column', md: 'row' }}
          sx={{ minHeight: { xs: 'auto', md: '600px' } }}
        >
          {/* Left Side - Product Image with Zoom */}
          <Box
            sx={{
              flex: { xs: '0 0 auto', md: '0 0 50%' },
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              p: 3
            }}
          >
            {/* Image Container with Rounded Corners */}
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'grey.50',
                borderRadius: 3,
                position: 'relative',
                overflow: 'hidden',
                cursor: zoom > 1 ? 'grab' : 'default',
                '&:active': {
                  cursor: zoom > 1 ? 'grabbing' : 'default'
                }
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {/* Badges */}
              <Chip
                label="New Arrival"
                sx={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  zIndex: 10,
                  backgroundColor: '#9333EA',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  height: 28,
                  px: 1.5,
                  borderRadius: '14px',
                  '& .MuiChip-label': {
                    px: 1
                  }
                }}
              />

              <Chip
                label="In Stock"
                sx={{
                  position: 'absolute',
                  top: 16,
                  left: 130,
                  zIndex: 10,
                  backgroundColor: '#10B981',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  height: 28,
                  px: 1.5,
                  borderRadius: '14px',
                  '& .MuiChip-label': {
                    px: 1
                  }
                }}
              />

              {/* Product Image */}
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 4
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  draggable={false}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
                    transition: isDragging ? 'none' : 'transform 0.2s ease-out',
                    userSelect: 'none',
                    borderRadius: '12px'
                  }}
                />
              </Box>

              {/* Zoom Controls - Overlaid at Bottom */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '24px',
                  px: 2,
                  py: 1,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                  zIndex: 10
                }}
              >
                <IconButton
                  onClick={handleZoomOut}
                  disabled={zoom <= 1}
                  size="small"
                  sx={{
                    color: 'grey.700',
                    '&:disabled': { color: 'grey.400' }
                  }}
                >
                  <ZoomOutIcon fontSize="small" />
                </IconButton>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'grey.700',
                    fontWeight: 600,
                    minWidth: 45,
                    textAlign: 'center',
                    fontSize: '0.875rem'
                  }}
                >
                  {Math.round(zoom * 100)}%
                </Typography>
                <IconButton
                  onClick={handleZoomIn}
                  disabled={zoom >= 3}
                  size="small"
                  sx={{
                    color: 'grey.700',
                    '&:disabled': { color: 'grey.400' }
                  }}
                >
                  <ZoomInIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          </Box>

          {/* Right Side - Product Details */}
          <Box
            sx={{
              flex: { xs: '0 0 auto', md: '0 0 50%' },
              p: { xs: 3, md: 4 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <Box>
              {/* Product Title */}
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  fontWeight: 600,
                  color: 'grey.900',
                  mb: 2,
                  fontSize: { xs: '1.25rem', md: '1.5rem' },
                  lineHeight: 1.3
                }}
              >
                {product.name}
              </Typography>

              {/* Price */}
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  color: '#9333EA',
                  mb: 3,
                  fontSize: { xs: '2rem', md: '2.5rem' }
                }}
              >
                {formatCurrency(showDiscount ? priceInfo.finalPrice : product.price)}
              </Typography>

              {/* Description */}
              <Box mb={3}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: 'grey.900',
                    mb: 1.5,
                    fontSize: '0.875rem'
                  }}
                >
                  Description
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'grey.600',
                    lineHeight: 1.6,
                    fontSize: '0.95rem'
                  }}
                >
                  {product.description}
                </Typography>
              </Box>

              {/* Category */}
              <Box mb={3}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: 'grey.900',
                    mb: 1.5,
                    fontSize: '0.875rem'
                  }}
                >
                  Category
                </Typography>
                <Box
                  sx={{
                    display: 'inline-block',
                    backgroundColor: '#F3F4F6',
                    color: 'grey.800',
                    fontWeight: 500,
                    textTransform: 'capitalize',
                    borderRadius: '8px',
                    px: 2,
                    py: 1,
                    fontSize: '0.9rem'
                  }}
                >
                  {product.category}
                </Box>
              </Box>

              {/* Quantity Selector */}
              <Box mb={4}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: 'grey.900',
                    mb: 1.5,
                    fontSize: '0.875rem'
                  }}
                >
                  Quantity
                </Typography>
                <Box display="flex" alignItems="center" gap={3}>
                  <IconButton
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    sx={{
                      border: '1px solid',
                      borderColor: 'grey.300',
                      borderRadius: '8px',
                      width: 40,
                      height: 40,
                      '&:hover': { borderColor: 'grey.400', bgcolor: 'grey.50' },
                      '&:disabled': { borderColor: 'grey.200', opacity: 0.5 }
                    }}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography
                    variant="h6"
                    sx={{
                      minWidth: 30,
                      textAlign: 'center',
                      fontWeight: 600,
                      fontSize: '1.25rem'
                    }}
                  >
                    {quantity}
                  </Typography>
                  <IconButton
                    onClick={handleIncrement}
                    sx={{
                      border: '1px solid',
                      borderColor: 'grey.300',
                      borderRadius: '8px',
                      width: 40,
                      height: 40,
                      '&:hover': { borderColor: 'grey.400', bgcolor: 'grey.50' }
                    }}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            </Box>

            {/* Add to Cart Button */}
            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<ShoppingCartIcon />}
              onClick={handleAddToCart}
              sx={{
                py: 1.5,
                fontWeight: 700,
                fontSize: '1rem',
                borderRadius: '12px',
                background: 'linear-gradient(90deg, #9333EA 0%, #EC4899 100%)',
                boxShadow: 'none',
                textTransform: 'none',
                '&:hover': {
                  background: 'linear-gradient(90deg, #7E22CE 0%, #DB2777 100%)',
                  boxShadow: 'none'
                },
                transition: 'all 0.2s ease-in-out'
              }}
            >
              Add to Cart
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  )
}

ProductQuickViewModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    name: PropTypes.string,
    category: PropTypes.string,
    price: PropTypes.number,
    image: PropTypes.string,
    description: PropTypes.string,
    inStock: PropTypes.bool,
    rating: PropTypes.number,
    reviews: PropTypes.number
  })
}

ProductQuickViewModal.displayName = 'ProductQuickViewModal'

export default memo(ProductQuickViewModal)

