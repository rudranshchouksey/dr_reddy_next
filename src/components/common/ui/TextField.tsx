import React from 'react';
import { Box, InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import '@/assets/styles/custom-textfiled.scss';

interface CustomTextFieldProps {
  wrapperClassName?: string;
  inputClassName?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  label?: React.ReactNode;
  required?: boolean;
  type?: 'search' | 'underline';
  inputType?: string;
  error?: boolean;
  helperText?: string;
}

const CustomTextField: React.FC<CustomTextFieldProps> = ({
  wrapperClassName = "",
  inputClassName = "",
  value,
  onChange,
  placeholder = 'Search for locations',
  type = "search",
  inputType = "text",
  required = false,
  label,
  error,
  helperText,
}) => {
  return (type === "search" ?
    <Box className={`custom-textfield-input ${wrapperClassName}`}>
      <TextField
        type={inputType}
        className={inputClassName}
        fullWidth
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
    </Box>
    :
    <TextField
      type={inputType}
      value={value}
      onChange={onChange}
      fullWidth
      className={inputClassName}
      variant='standard'
      placeholder={placeholder}
      slotProps={{
        input: {
          startAdornment: <InputAdornment position="start">{label} {required ? <span className='text-danger' style={{ marginLeft: 2 }}>*</span> : <></>}</InputAdornment>,
        },
      }}
      error={error}
      helperText={helperText}
      FormHelperTextProps={{
        className: "text-danger para-3",
        sx: { mt: 1 }
      }}
    />
  )
}

export default CustomTextField;