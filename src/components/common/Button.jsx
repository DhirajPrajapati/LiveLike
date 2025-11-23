import React, { memo } from 'react'
import { Button as MuiButton } from '@mui/material'
import PropTypes from 'prop-types'

const Button = ({ children, ...props }) => {
  return <MuiButton {...props}>{children}</MuiButton>
}

Button.propTypes = {
  children: PropTypes.node
}

Button.displayName = 'Button'

export default memo(Button)

