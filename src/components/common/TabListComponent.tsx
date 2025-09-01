// import React from 'react';
// import {
//     Box,
//     Button,
//     Drawer,
//     IconButton,
//     List,
//     ListItem,
//     ListItemIcon,
//     ListItemText,
//     Tab,
// } from '@mui/material';
// import TabList from '@mui/lab/TabList';
// import TabContext from '@mui/lab/TabContext'; // <-- Add this import
// import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
// import CloseIcon from '@mui/icons-material/Close';
// import { useIsMobile } from '@/lib/hooks/useMobile';
// import { CheckIcon } from 'lucide-react';

// interface TabListComponentProps {
//     value?: string;
//     paddingleft?: string;
//     onChange: (newValue: string) => void;
//     list: {
//         label: string;
//         value: string;
//     }[];
// }

// const TabListComponent: React.FC<TabListComponentProps> = ({ value, paddingleft, list, onChange }) => {
//     const isMobile = useIsMobile();
//     const selectedTabName = list?.find((ele) => ele.value === value)?.label;

//     const [isOpenDrawer, setIsOpenDrawer] = React.useState(false);

//     const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
//         if (
//             event.type === 'keydown' &&
//             ((event as React.KeyboardEvent).key === 'Tab' ||
//                 (event as React.KeyboardEvent).key === 'Shift')
//         ) {
//             return;
//         }
//         setIsOpenDrawer(open);
//     };

//     const scolableOnMobile: Partial<React.ComponentProps<typeof TabList>> = isMobile ? { variant: 'scrollable', scrollButtons: 'auto' } : {};

//     return isMobile && list.length > 2 ? (
//         <Box className="mobile-tab-menu" sx={{ marginBottom: { lg: '64px', xs: '40px' } }}>
//             <Button
//                 className="para-1 font-weight-700 text-primary"
//                 endIcon={
//                     <KeyboardArrowDownIcon
//                         style={{
//                             height: 24,
//                             width: 24,
//                             transform: 'scale(1.5)',
//                             color: '#5225B5',
//                         }}
//                     />
//                 }
//                 disableRipple
//                 onClick={toggleDrawer(true)}
//             >
//                 {selectedTabName}
//             </Button>

//             <Drawer
//                 className="drawerContent-parent"
//                 anchor="bottom"
//                 open={isOpenDrawer}
//                 onClose={toggleDrawer(false)}
//                 classes={{ paper: 'drawerPaper' }}
//             >
//                 <Box
//                     role="presentation"
//                     onClick={toggleDrawer(false)}
//                     onKeyDown={toggleDrawer(false)}
//                 >
//                     <div className="drawerContent">
//                         <div className="header">
//                             <span className="dragIndicator" />
//                             <IconButton className="close-icon" onClick={toggleDrawer(false)}>
//                                 <CloseIcon />
//                             </IconButton>
//                         </div>
//                         <List>
//                             {list?.map((ele, index) => (
//                                 <ListItem
//                                     key={index}
//                                     onClick={() => onChange(ele.value)}
//                                     className="listItem"
//                                 >
//                                     <ListItemText primary={ele.label} />
//                                     {ele.value === value ? (
//                                         <ListItemIcon className="checkIcon">
//                                             <CheckIcon style={{ color: '#5225B5' }} />
//                                         </ListItemIcon>
//                                     ) : null}
//                                 </ListItem>
//                             ))}
//                         </List>
//                     </div>
//                 </Box>
//             </Drawer>
//         </Box>
//     ) : (
//         <Box
//             className="main-wrp"
//             sx={{
//                 borderBottom: 1,
//                 borderColor: 'divider',
//                 borderBottomColor: '#EAEAEA',
//                 marginBottom: { lg: '64px', xs: '40px' },
//                 ...(paddingleft && { paddingInline: '0' })
//             }}
//         >
//             <TabContext value={value ?? ''}>
//                 <TabList
//                     onChange={(_, newValue) => onChange(newValue)}
//                     aria-label="digitalisation tab"
//                     sx={{
//                         '& .MuiTabs-indicator': {
//                             backgroundColor: '#5225B5',  // Active line color
//                         },
//                         '.MuiTabs-list': {
//                             gap: { xs: "32px", lg: "48px" }
//                         },
//                     }}
//                     {...scolableOnMobile}
//                 >
//                     {list.map((ele, index) => (
//                         <Tab
//                             disableRipple
//                             key={index}
//                             label={ele.label}
//                             value={ele.value}
//                             className="para-3 font-weight-700"
//                             sx={{
//                                 padding: "32px 0px 22px 0px !important",
//                                 color: "var(--surface-200)",
//                                 '&.Mui-selected': {
//                                     color: '#5225B5',
//                                 },
//                                 textTransform: "capitalize",
//                             }}
//                         />
//                     ))}
//                 </TabList>
//             </TabContext>
//         </Box>
//     )


// };

// export default TabListComponent;


import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tab,
} from '@mui/material';
import TabList from '@mui/lab/TabList';
import TabContext from '@mui/lab/TabContext';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CloseIcon from '@mui/icons-material/Close';
import { useIsMobile } from '@/lib/hooks/useMobile';
import { CheckIcon } from 'lucide-react';

interface TabListComponentProps {
  value?: string;
  paddingleft?: string;
  enableMore?: boolean,
  onChange: (newValue: string) => void;
  list: {
    label: string;
    value: string;
  }[];
  hasMobilePaddingBottom?: boolean;
}

const TabListComponent: React.FC<TabListComponentProps> = ({ value, paddingleft, list, onChange, enableMore = false, hasMobilePaddingBottom = true }) => {
  const isMobile = useIsMobile();
  const selectedTabName = list?.find((ele) => ele.value === value)?.label;

  const [isOpenDrawer, setIsOpenDrawer] = useState(false);
  const [visibleTabs, setVisibleTabs] = useState<typeof list>(list);
  const [overflowTabs, setOverflowTabs] = useState<typeof list>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const measurerRef = useRef<HTMLDivElement>(null);

  const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event.type === 'keydown' &&
      ((event as React.KeyboardEvent).key === 'Tab' ||
        (event as React.KeyboardEvent).key === 'Shift')
    ) {
      return;
    }
    setIsOpenDrawer(open);
  };

  const calculateTabs = () => {
    if (!containerRef.current || !measurerRef.current) return;

    const containerWidth = containerRef.current.offsetWidth;
    const moreTabWidth = 80; // reserve for "More" tab if needed

    const vis: typeof list = [];
    const over: typeof list = [];

    let total = 0;

    // First, measure all tabs and record widths
    const tabWidths = list.map((tab) => {
      measurerRef.current!.innerText = tab.label;
      return measurerRef.current!.offsetWidth + 48;
    });

    // Then try to fit tabs while reserving space for "More" *only if needed*
    for (let i = 0; i < list.length; i++) {
      const nextWidth = tabWidths[i];
      const isLastTab = i === list.length - 1;

      // Temporarily include 'More' space only if NOT the last tab
      const reserveSpace = !isLastTab ? moreTabWidth : 0;

      if (total + nextWidth + reserveSpace <= containerWidth) {
        total += nextWidth;
        vis.push(list[i]);
      } else {
        over.push(...list.slice(i));
        break;
      }
    }

    if (over.length === 0) {
      setVisibleTabs(list);
      setOverflowTabs([]);
    } else {
      setVisibleTabs(vis);
      setOverflowTabs(over);
    }
  };

  useEffect(() => {
    // Ensure DOM is painted before measuring
    const raf = requestAnimationFrame(() => {
      calculateTabs();
    });

    const resizeListener = () => calculateTabs();
    window.addEventListener("resize", resizeListener);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resizeListener);
    };
  }, [list]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const scolableOnMobile: Partial<React.ComponentProps<typeof TabList>> = isMobile ? { variant: 'scrollable', scrollButtons: 'auto' } : {};

  // ===== Mobile View with Drawer =====
  if (isMobile && list.length > 2) {
    return (
      <Box className="mobile-tab-menu" sx={{ marginBottom: { lg: '64px', xs: hasMobilePaddingBottom ? '40px' : '0px' } }}>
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
          sx={{
            px: { xs: "16px !important", lg: 0 }
          }}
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
                <span className="dragIndicator" />
                <IconButton className="close-icon" onClick={toggleDrawer(false)}>
                  <CloseIcon />
                </IconButton>
              </div>
              <List>
                {list.map((ele, index) => (
                  <ListItem key={index} onClick={() => onChange(ele.value)} className="listItem">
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

  // ===== Desktop View =====
  return (
    enableMore ? (<Box
      className="main-wrp"
      ref={containerRef}
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        borderBottomColor: '#EAEAEA',
        marginBottom: { lg: '64px', xs: '40px' },
        ...(paddingleft && { paddingInline: '0' }),
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <TabContext value={value ?? ''}>
        <TabList
          onChange={(_, newValue) => onChange(newValue)}
          aria-label="custom tabs"
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#5225B5',
            },
            '.MuiTabs-list': {
              display: 'flex',
              gap: { xs: '32px', lg: '48px' },
              alignItems: 'center'
            },
          }}
          variant={isMobile ? 'scrollable' : undefined}
          scrollButtons={isMobile ? 'auto' : undefined}
        >

          {visibleTabs.map((ele) => (
            <Tab
              key={ele.value}
              label={ele.label}
              value={ele.value}
              disableRipple
              className="para-3 font-weight-700"
              sx={{
                padding: '32px 0px 22px 0px !important',
                color: 'var(--surface-200)',
                '&.Mui-selected': { color: '#5225B5' },
                textTransform: 'capitalize',
              }}
            />
          ))}

          {overflowTabs.length > 0 && (
            <Tab
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  More
                  <KeyboardArrowDownIcon />
                </Box>
              }
              value={"#more-tab"}
              onClick={handleMenuOpen}
              disableRipple
              sx={{
                padding: '32px 0px 22px 0px !important',
                color: 'var(--surface-200)',
                '&.Mui-selected': { color: '#5225B5' },
                textTransform: 'capitalize',
                cursor: 'pointer'
              }}
            />
          )}
        </TabList>

        {overflowTabs.length > 0 && (
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            MenuListProps={{ sx: { padding: 0 } }}
          >
            {overflowTabs.map((tab) => (
              <MenuItem
                key={tab.value}
                onClick={() => {
                  onChange(tab.value);
                  handleMenuClose();
                }}
                selected={tab.value === value}
                sx={{
                  fontWeight: 500,
                  fontSize: '14px',
                  textTransform: 'capitalize',
                  padding: "10px 16px !important"
                }}
              >
                {tab.label}
              </MenuItem>
            ))}
          </Menu>
        )}
      </TabContext>

      {/* Invisible tab label measurer */}
      <Box
        ref={measurerRef}
        sx={{
          position: 'absolute',
          visibility: 'hidden',
          whiteSpace: 'nowrap',
          fontWeight: 700,
          fontSize: '14px',
          fontFamily: 'inherit',
          padding: '32px 24px 22px 24px', // match actual Tab padding!
        }}
      />


    </Box>) : (
      <Box
        className="main-wrp"
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          borderBottomColor: '#EAEAEA',
          marginBottom: { lg: '64px', xs: '40px' },
          ...(paddingleft && { paddingInline: '0' })
        }}
      >
        <TabContext value={value ?? ''}>
          <TabList
            onChange={(_, newValue) => onChange(newValue)}
            aria-label="digitalisation tab"
            sx={{
              '& .MuiTabs-indicator': {
                backgroundColor: '#5225B5',  // Active line color
              },
              '.MuiTabs-list': {
                gap: { xs: "32px", lg: "48px" }
              },
            }}
            {...scolableOnMobile}
          >
            {list.map((ele, index) => (
              <Tab
                disableRipple
                key={index}
                label={ele.label}
                value={ele.value}
                className="para-2 font-weight-700"
                sx={{
                  padding: "32px 0px 22px 0px !important",
                  color: "var(--neutral-100)",
                  '&.Mui-selected': {
                    color: "var(--brand-100)",
                  },
                  textTransform: "capitalize",
                }}
              />
            ))}
          </TabList>
        </TabContext>
      </Box>
    )
  );
};

export default TabListComponent;
