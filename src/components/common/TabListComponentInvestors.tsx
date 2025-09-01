import React, { useState } from 'react';
import {
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tab,
  Tabs,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CloseIcon from '@mui/icons-material/Close';
import { CheckIcon } from 'lucide-react';
import { useIsMobile } from '@/lib/hooks/useMobile';

interface TabListComponentProps {
  value?: string;
  paddingleft?: string;
  onChange: (newValue: string) => void;
  list: {
    label: string;
    value: string;
  }[];
}

const TabListComponent: React.FC<TabListComponentProps> = ({
  value,
  paddingleft,
  list,
  onChange,
}) => {
  const isMobile = useIsMobile();
  const selectedTabName = list?.find((ele) => ele.value === value)?.label;
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);

  const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event.type === 'keydown' &&
      ((event as React.KeyboardEvent).key === 'Tab' || (event as React.KeyboardEvent).key === 'Shift')
    ) {
      return;
    }
    setIsOpenDrawer(open);
  };

  // ========== MOBILE VIEW ==========
  if (isMobile && list.length > 2) {
    return (
      <Box className="mobile-tab-menu" sx={{ marginBottom: { lg: '64px', xs: '40px' } }}>
        <Button
          className="para-1 font-weight-700 text-primary"
          endIcon={
            <KeyboardArrowDownIcon
              style={{
                height: 24,
                width: 24,
                transform: 'scale(1.5)',
                color: '#5225B5',
              }}
            />
          }
          disableRipple
          onClick={toggleDrawer(true)}
        >
          {selectedTabName}
        </Button>

        <Drawer
          className="drawerContent-parent"
          anchor="bottom"
          open={isOpenDrawer}
          onClose={toggleDrawer(false)}
          classes={{ paper: 'drawerPaper' }}
        >
          <Box role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
            <div className="drawerContent">
              <div className="header">
                <IconButton className="close-icon" onClick={toggleDrawer(false)}>
                  <CloseIcon />
                </IconButton>
              </div>
              <List>
                {list.map((ele, index) => (
                  <ListItem key={index} onClick={() => onChange(ele.value)} className="listItem">
                    {/* <span className="dragIndicator" /> */}
                    <ListItemText primary={ele.label} />
                    {ele.value === value ? (
                      <ListItemIcon className="checkIcon">
                        <CheckIcon style={{ color: '#5225B5' }} />
                      </ListItemIcon>
                    ) : null}
                  </ListItem>
                ))}
              </List>
            </div>
          </Box>
        </Drawer>
      </Box>
    );
  }

  // ========== DESKTOP MULTI-ROW VIEW ==========
  return (
    <Box
      className="main-wrp"
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        borderBottomColor: '#EAEAEA',
        marginBottom: { lg: '64px', xs: '40px' },
        ...(paddingleft && { paddingInline: '0' }),
      }}
    >
      <Tabs
        value={value ?? ''}
        onChange={(_, newValue) => onChange(newValue)}
        aria-label="multi-row tabs"
        sx={{
          '& .MuiTabs-indicator': {
            backgroundColor: 'transparent',
          },
          '& .MuiTabs-flexContainer': {
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px 48px',
          },
        }}
      >
        {list.map((ele) => (
          <Tab
            key={ele.value}
            label={ele.label}
            value={ele.value}
            disableRipple
            className="para-3 font-weight-700"
            sx={{
              padding: '16px 0px 22px 0px !important',
              color: 'var(--surface-200)',
              textTransform: 'capitalize',
              minWidth: 'max-content',
              flexShrink: 0,
              borderBottom: '2px solid transparent',
              '&.Mui-selected': {
                transition: "all 0.25s ease",
                color: '#5225B5',
                borderBottom: '2px solid #5225B5',
              },
            }}
          />
        ))}
      </Tabs>
    </Box>
  );
};

export default TabListComponent;