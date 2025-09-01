import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';

export interface SimpleDialogProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    children?: React.ReactNode;
}

export function VideoModelDialog(props: SimpleDialogProps) {
    const { setOpen, open, children } = props;

    const handleClose = () => {
        setOpen(false);
        setTimeout(() => {
            console.log('here', open);
        }, 1000);
        
    };

    return (
        <Dialog
            onClose={handleClose}
            open={open}
            fullWidth
            maxWidth="md"
            slotProps={{
                paper: {
                    sx: {
                        backgroundColor: 'transparent',
                        boxShadow: 'none',
                        overflow: 'hidden',
                        maxWidth: { xs: "100vw", lg: '1280px' },
                        maxHeight: { xs: "240px", lg: "720px" },
                        height: "100%",
                        width: "100%",
                        borderRadius: { xs: 0, lg: 2 },
                        '@media (max-width: 600px)': {
                            m: 0,
                        },
                    },
                }
            }}
        >
            <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={{
                    position: 'absolute',
                    right: { xs: 16, lg: 32 },
                    top: { xs: 16, lg: 32 },
                    color: '#fff',
                    zIndex: 99,
                }}
            >
                <CloseIcon />
            </IconButton>

            <DialogContent
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                    '@media (max-width: 600px)': {
                        p: 0,
                    },
                }}

            >
                <Box sx={{ width: '100%', height: '100%', borderRadius: { xs: 0, lg: 2 }, overflow: "hidden" }}>
                    {children}
                </Box>
            </DialogContent>
        </Dialog>
    );
}