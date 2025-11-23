import React, { memo } from 'react'
import { Badge as MuiBadge } from '@mui/material'
import PropTypes from 'prop-types'

const Badge = ({ children, ...props }) => {
  return <MuiBadge {...props}>{children}</MuiBadge>
}

Badge.propTypes = {
  children: PropTypes.node
}

Badge.displayName = 'Badge'

export default memo(Badge)

