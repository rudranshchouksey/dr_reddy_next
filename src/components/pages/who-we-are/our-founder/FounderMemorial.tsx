import { Box, Typography } from '@mui/material'
import React from 'react'
import './Aboutfounder.scss'

const FounderMemorial = () => {
  return (
    <div>
      <Box className='founder-memorial-section'>
        <Typography variant='h2' className='text-global h2 '>Visit the Founder's Memorial</Typography>
        <Typography className='text-gray para-1'>Register with your details below</Typography>
      </Box>
    </div>
  )
}

export default FounderMemorial
