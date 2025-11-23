import React, { memo } from 'react'
import { Typography as MuiTypography } from '@mui/material'
import PropTypes from 'prop-types'

const Typography = ({ children, ...props }) => {
  return <MuiTypography {...props}>{children}</MuiTypography>
}

Typography.propTypes = {
  children: PropTypes.node
}

Typography.displayName = 'Typography'

export default memo(Typography)

