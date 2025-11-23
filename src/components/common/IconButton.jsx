import React, { memo } from 'react'
import { IconButton as MuiIconButton } from '@mui/material'
import PropTypes from 'prop-types'

const IconButton = ({ children, ...props }) => {
  return <MuiIconButton {...props}>{children}</MuiIconButton>
}

IconButton.propTypes = {
  children: PropTypes.node
}

IconButton.displayName = 'IconButton'

export default memo(IconButton)

