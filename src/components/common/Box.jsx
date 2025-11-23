import React, { memo } from 'react'
import { Box as MuiBox } from '@mui/material'
import PropTypes from 'prop-types'

const Box = ({ children, ...props }) => {
  return <MuiBox {...props}>{children}</MuiBox>
}

Box.propTypes = {
  children: PropTypes.node
}

Box.displayName = 'Box'

export default memo(Box)

