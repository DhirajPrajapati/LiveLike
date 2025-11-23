import React, { memo } from 'react'
import { Card as MuiCard } from '@mui/material'
import PropTypes from 'prop-types'

const Card = ({ children, ...props }) => {
  return <MuiCard {...props}>{children}</MuiCard>
}

Card.propTypes = {
  children: PropTypes.node
}

Card.displayName = 'Card'

export default memo(Card)

