import React, { memo, useState } from 'react'
import {
  Drawer,
  Divider,
  List,
  ListItem,
  Avatar,
  Dialog,
  DialogContent
} from '@mui/material'
import { Box, Typography, IconButton, Button } from 'components/common'
import {
  Close as CloseIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material'
import { useSelector, useDispatch } from 'react-redux'
import {
  selectCartItems,
  selectCartIsOpen,
  selectCartTotal,
  selectCartItemsCount,
  closeCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart
} from 'store/slices/cart.slice'
import { formatCurrency } from 'utils/currency.utils'

const ShoppingCartDrawer = () => {
  const dispatch = useDispatch()
  const isOpen = useSelector(selectCartIsOpen)
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)
  const itemsCount = useSelector(selectCartItemsCount)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const handleClose = () => {
    dispatch(closeCart())
  }

  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id))
  }

  const handleDecrement = (id) => {
    dispatch(decrementQuantity(id))
  }

  const handleRemove = (id) => {
    dispatch(removeFromCart(id))
  }

  const handleCheckout = () => {
    setShowSuccessModal(true)
    setTimeout(() => {
      setShowSuccessModal(false)
      dispatch(clearCart())
      dispatch(closeCart())
    }, 3000)
  }

  return (
    <>
      <Drawer
        anchor="right"
        open={isOpen}
        onClose={handleClose}
        PaperProps={{
          sx: {
            width: { xs: '100%', sm: 400 },
            p: 0
          }
        }}
      >
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <Box
            sx={{
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid',
              borderColor: 'grey.200'
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              Shopping Cart
            </Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Cart Items */}
          {items.length === 0 ? (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 2,
                p: 3
              }}
            >
              <Typography variant="h6" color="text.secondary">
                Your cart is empty
              </Typography>
              <Button
                variant="contained"
                onClick={handleClose}
                sx={{
                  background: 'linear-gradient(90deg, #9333EA 0%, #EC4899 100%)',
                  '&:hover': {
                    background: 'linear-gradient(90deg, #7E22CE 0%, #DB2777 100%)'
                  }
                }}
              >
                Continue Shopping
              </Button>
            </Box>
          ) : (
            <>
              <List sx={{ flex: 1, overflow: 'auto', p: 2, maxHeight: 'calc(100vh - 200px)' }}>
                {items.map((item) => {
                  const price = item.discountedPrice || item.price
                  return (
                    <ListItem
                      key={item.id}
                      sx={{
                        p: 2,
                        mb: 2,
                        border: '1px solid',
                        borderColor: 'grey.200',
                        borderRadius: 2,
                        flexDirection: 'column',
                        alignItems: 'stretch',
                        gap: 2
                      }}
                    >
                      <Box display="flex" gap={2}>
                        <Avatar
                          src={item.image}
                          variant="rounded"
                          sx={{
                            width: 80,
                            height: 80,
                            bgcolor: 'grey.100',
                            '& img': {
                              objectFit: 'contain',
                              p: 1
                            }
                          }}
                        />
                        <Box flex={1}>
                          <Typography
                            variant="body1"
                            fontWeight={600}
                            sx={{
                              mb: 0.5,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical'
                            }}
                          >
                            {item.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="primary"
                            fontWeight={700}
                          >
                            {formatCurrency(price)}
                          </Typography>
                        </Box>
                        <IconButton
                          size="small"
                          onClick={() => handleRemove(item.id)}
                          sx={{ color: 'error.main', alignSelf: 'flex-start' }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>

                      <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Box display="flex" alignItems="center" gap={2}>
                          <IconButton
                            size="small"
                            onClick={() => handleDecrement(item.id)}
                            sx={{
                              border: '1px solid',
                              borderColor: 'grey.300',
                              borderRadius: 1,
                              width: 32,
                              height: 32
                            }}
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <Typography variant="body1" fontWeight={600} sx={{ minWidth: 20, textAlign: 'center' }}>
                            {item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => handleIncrement(item.id)}
                            sx={{
                              border: '1px solid',
                              borderColor: 'grey.300',
                              borderRadius: 1,
                              width: 32,
                              height: 32
                            }}
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>
                        <Typography variant="body1" fontWeight={700} color="primary">
                          {formatCurrency(price * item.quantity)}
                        </Typography>
                      </Box>
                    </ListItem>
                  )
                })}
              </List>

              {/* Footer */}
              <Box
                sx={{
                  p: 3,
                  borderTop: '1px solid',
                  borderColor: 'grey.200',
                  bgcolor: 'background.paper',
                  boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.05)',
                  flexShrink: 0
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6" fontWeight="bold">
                    Total
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="primary">
                    {formatCurrency(total)}
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handleCheckout}
                  sx={{
                    py: 1.5,
                    fontWeight: 700,
                    fontSize: '1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(90deg, #9333EA 0%, #EC4899 100%)',
                    '&:hover': {
                      background: 'linear-gradient(90deg, #7E22CE 0%, #DB2777 100%)'
                    }
                  }}
                >
                  Checkout
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Drawer>

      {/* Success Modal */}
      <Dialog
        open={showSuccessModal}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 2
          }
        }}
      >
        <DialogContent>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            py={4}
            gap={2}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'scaleIn 0.5s ease-out',
                '@keyframes scaleIn': {
                  '0%': {
                    transform: 'scale(0)',
                    opacity: 0
                  },
                  '50%': {
                    transform: 'scale(1.1)'
                  },
                  '100%': {
                    transform: 'scale(1)',
                    opacity: 1
                  }
                }
              }}
            >
              <CheckCircleIcon sx={{ fontSize: 48, color: 'white' }} />
            </Box>
            <Typography
              variant="h5"
              fontWeight="bold"
              textAlign="center"
              sx={{
                animation: 'fadeIn 0.5s ease-out 0.3s both',
                '@keyframes fadeIn': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(10px)'
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)'
                  }
                }
              }}
            >
              Order Placed Successfully!
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              textAlign="center"
              sx={{
                animation: 'fadeIn 0.5s ease-out 0.5s both',
                '@keyframes fadeIn': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(10px)'
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)'
                  }
                }
              }}
            >
              Thank you for your purchase!
              <br />
              Your order will be delivered soon.
            </Typography>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

ShoppingCartDrawer.displayName = 'ShoppingCartDrawer'

export default memo(ShoppingCartDrawer)

