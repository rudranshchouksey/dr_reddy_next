import React from 'react';
import {
    Autocomplete,
    TextField,
    InputAdornment,
    Popper,
    styled,
    AutocompleteRenderOptionState
} from '@mui/material';

const CustomPopper = styled(Popper)(() => ({
    zIndex: 1300,
    '& .MuiAutocomplete-paper': {
        backgroundColor: '#fff',
        borderRadius: 12,
        boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
        color: '#333',
        fontSize: 14,
    },
}));

export type OptionType = {
    label: string;
    code: string;
};

type CustomAutocompleteProps<T = OptionType> = {
    options: T[];
    value: T | undefined;
    onChange: (event: React.SyntheticEvent, value: T | null) => void;
    placeholder?: string;
    label?: React.ReactNode;
    required?: boolean;
    fullWidth?: boolean;
    disableUnderline?: boolean;
    renderOptionCustom?: (
        props: React.HTMLAttributes<HTMLLIElement>,
        option: T,
        state: AutocompleteRenderOptionState
    ) => React.ReactNode;
    error?: boolean;
    helperText: string;
};


const CustomAutocomplete = React.forwardRef<HTMLInputElement, CustomAutocompleteProps>(({
    options,
    value,
    onChange,
    placeholder = '',
    label = 'Select',
    required = false,
    fullWidth = true,
    disableUnderline = false,
    renderOptionCustom,
    error,
    helperText
}, ref) => {
    return (
        <Autocomplete
            options={options}
            value={value}
            onChange={onChange}
            fullWidth={fullWidth}
            disableClearable={true}
            PopperComponent={CustomPopper}
            getOptionLabel={(option) => option.label}
            {...(renderOptionCustom && renderOptionCustom)}
            renderInput={(params) => (
                <TextField
                    {...params}
                    className='para-2'
                    inputRef={ref}
                    variant="standard"
                    placeholder={placeholder}
                    InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                            <InputAdornment position="start">
                                {label} {required ? <span style={{ color: 'red' }}>*</span> : null}
                            </InputAdornment>
                        ),
                        disableUnderline,
                    }}
                    error={error}
                    helperText={helperText}
                    FormHelperTextProps={{
                        className: "text-danger para-3",
                        sx: { mt: 1 }
                    }}
                />
            )}
        />
    );
});

CustomAutocomplete.displayName = 'CustomAutocomplete';

export default CustomAutocomplete;
