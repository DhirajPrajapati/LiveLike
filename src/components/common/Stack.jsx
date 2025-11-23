import React, { memo } from 'react'
import { Stack as MuiStack } from '@mui/material'
import PropTypes from 'prop-types'

const Stack = ({ children, ...props }) => {
  return <MuiStack {...props}>{children}</MuiStack>
}

Stack.propTypes = {
  children: PropTypes.node
}

Stack.displayName = 'Stack'

export default memo(Stack)

