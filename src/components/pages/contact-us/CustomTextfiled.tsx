import { Box, InputAdornment, TextField } from '@mui/material'
import React from 'react'
import SearchIcon from '@mui/icons-material/Search';
import './Custometextfiled.scss'

const CustomTextfiled = () => {
    return (
        <Box className='custom-textfield-input'>
            <TextField fullWidth placeholder='Search for locations'
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <SearchIcon />
                        </InputAdornment>
                    ),
                }}
            />
        </Box>
    )
}

export default CustomTextfiled
