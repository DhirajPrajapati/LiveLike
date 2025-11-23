import React, { memo } from 'react'
import { Grid as MuiGrid } from '@mui/material'
import PropTypes from 'prop-types'

const Grid = ({ children, ...props }) => {
  return <MuiGrid {...props}>{children}</MuiGrid>
}

Grid.propTypes = {
  children: PropTypes.node
}

Grid.displayName = 'Grid'

export default memo(Grid)

