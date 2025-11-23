import React, { memo } from 'react'
import { Box, Typography } from '@mui/material'
import { ShoppingBag } from '@mui/icons-material'

const LoadingScreen = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        zIndex: 9999,
        animation: 'fadeOut 0.5s ease-in-out 2s forwards',
        '@keyframes fadeOut': {
          '0%': {
            opacity: 1,
            visibility: 'visible'
          },
          '100%': {
            opacity: 0,
            visibility: 'hidden'
          }
        }
      }}
    >
      {/* Animated Shopping Bag Icon */}
      <Box
        sx={{
          position: 'relative',
          mb: 3,
          animation: 'bounce 1s ease-in-out infinite',
          '@keyframes bounce': {
            '0%, 100%': {
              transform: 'translateY(0)'
            },
            '50%': {
              transform: 'translateY(-20px)'
            }
          }
        }}
      >
        <ShoppingBag
          sx={{
            fontSize: '5rem',
            color: 'white',
            filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3))'
          }}
        />
        
        {/* Pulsing Circle */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            animation: 'pulse 1.5s ease-out infinite',
            '@keyframes pulse': {
              '0%': {
                transform: 'translate(-50%, -50%) scale(0.8)',
                opacity: 1
              },
              '100%': {
                transform: 'translate(-50%, -50%) scale(1.5)',
                opacity: 0
              }
            }
          }}
        />
      </Box>

      {/* Brand Name */}
      <Typography
        variant="h3"
        sx={{
          color: 'white',
          fontWeight: 700,
          mb: 1,
          letterSpacing: '2px',
          animation: 'slideUp 0.8s ease-out',
          '@keyframes slideUp': {
            '0%': {
              opacity: 0,
              transform: 'translateY(30px)'
            },
            '100%': {
              opacity: 1,
              transform: 'translateY(0)'
            }
          }
        }}
      >
        LiveLike
      </Typography>

      {/* Tagline */}
      <Typography
        variant="body1"
        sx={{
          color: 'rgba(255, 255, 255, 0.9)',
          fontWeight: 400,
          animation: 'slideUp 0.8s ease-out 0.2s both',
          '@keyframes slideUp': {
            '0%': {
              opacity: 0,
              transform: 'translateY(30px)'
            },
            '100%': {
              opacity: 1,
              transform: 'translateY(0)'
            }
          }
        }}
      >
        Your Shopping Experience Starts Here
      </Typography>

      {/* Loading Dots */}
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          mt: 4
        }}
      >
        {[0, 1, 2].map((index) => (
          <Box
            key={index}
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: 'white',
              animation: `dotPulse 1.4s ease-in-out ${index * 0.2}s infinite`,
              '@keyframes dotPulse': {
                '0%, 80%, 100%': {
                  transform: 'scale(0.6)',
                  opacity: 0.5
                },
                '40%': {
                  transform: 'scale(1)',
                  opacity: 1
                }
              }
            }}
          />
        ))}
      </Box>
    </Box>
  )
}

LoadingScreen.displayName = 'LoadingScreen'

export default memo(LoadingScreen)

