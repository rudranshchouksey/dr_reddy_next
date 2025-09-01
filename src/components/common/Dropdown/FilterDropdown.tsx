import React from 'react';
import { Menu, MenuItem, PaperProps, SxProps, Theme } from "@mui/material";
import Button, { CustomVariant } from '../Button/Button';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useIsMobile } from '@/lib/hooks/useMobile';

export interface MenuOption {
    label: string;
    value: string;
    icon?: React.ReactNode;
}

interface FilterDropdownProps {
    menuOptions: MenuOption[];
    onSelect: (value: string) => void;
    defaultValue?: string;
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
    variant?: CustomVariant;
    label?: string;
    sx?: SxProps<Theme>;
}

const menuPosition = {
    anchorOrigin: {
        vertical: "bottom" as 'top' | 'center' | 'bottom',
        horizontal: "left" as 'left' | 'center' | 'right',
    },
    transformOrigin: {
        vertical: 'top' as 'top' | 'center' | 'bottom',
        horizontal: 'left' as 'left' | 'center' | 'right',
    },
    PaperProps: {
        elevation: 4,
        sx: {
            mt: 1,
            borderRadius: "12px",
            minWidth: 160,
            paddingY: 1,
            backgroundColor: "background.paper",
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.08)",
        },
    } as PaperProps,
};

const FilterDropdown: React.FC<FilterDropdownProps> = ({ label, menuOptions, onSelect, defaultValue = '', startIcon, endIcon = <KeyboardArrowDownIcon />, variant, sx }) => {

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [selected, setSelected] = React.useState<MenuOption | undefined>(menuOptions.find((opt) => opt.value === defaultValue) || menuOptions[0]);
    const isMobile = useIsMobile();

    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = (option?: MenuOption) => {
        setAnchorEl(null);
        if (option) {
            setSelected(option);
            onSelect(option.value);
        }
    };

    return (<>
        <Button
            id="demo-customized-button"
            aria-controls={open ? 'demo-customized-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            disableElevation
            disableRipple
            onClick={handleClick}
            startIcon={startIcon}
            endIcon={endIcon}
            className='filter-menu-button para-3 text-primary'
            style={{ padding: isMobile ? "8px 14px !important" : "8px 16px !important" }}
            variant={variant ?? "primary_button"}
            sx={sx}
        >
            {label ?? (selected?.label || 'Select')}
        </Button>

        <Menu
            id="demo-customized-menu"
            slotProps={{ list: { 'aria-labelledby': 'demo-customized-button', sx: { p: 0 } } }}
            anchorEl={anchorEl}
            open={open}
            onClose={() => handleClose()}
            {...menuPosition}
        >
            {menuOptions.map((option, index) => (
                <MenuItem
                    key={index}
                    onClick={() => handleClose(option)}
                    disableRipple
                    className='text-global font-weight-400'
                    sx={{ "&:hover": { background: "transparent" } }}
                >
                    {option.label} {option.icon}
                </MenuItem>
            ))}
        </Menu>
    </>);
};

export default FilterDropdown;
