import React, { memo } from 'react'
import { Container as MuiContainer } from '@mui/material'
import PropTypes from 'prop-types'

const Container = ({ children, ...props }) => {
  return <MuiContainer {...props}>{children}</MuiContainer>
}

Container.propTypes = {
  children: PropTypes.node
}

Container.displayName = 'Container'

export default memo(Container)

