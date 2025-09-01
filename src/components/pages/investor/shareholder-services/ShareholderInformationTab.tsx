// import React from 'react';
// import { Box, Divider, Grid, Menu, MenuItem, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
// import { TabItem } from './Tabs';
// import ReddyTypography from '@/components/common/ReddyTypography';
// import arrowRight from '@/assets/images/arrow-right-solid.svg';

// import FilterDropdown, { MenuOption } from '@/components/common/Dropdown/FilterDropdown';
// import { BulleteListIcon, DownloadIcon, TopLeftIcon } from '@/assets/images/svg/icons';
// import Button from '@/components/common/Button/Button';

// interface Props {
//   data: TabItem;
// }

// const ShareholderMenuDropdown = ({ menuOptions, onSelect }: { menuOptions: MenuOption[]; onSelect: (value: string) => void; }) => {
//   const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
//   const open = Boolean(anchorEl);

//   const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleClose = (option?: MenuOption) => {
//     setAnchorEl(null);
//     if (option) {
//       onSelect(option.value);
//     }
//   };

//   return (<>
//     <Button
//       startIcon={<BulleteListIcon />}
//       endIcon={<></>}
//       variant="secondary_button"
//       onClick={handleClick}
//       sx={{ maxWidth: "fit-content", padding: "8px 16px !important", "&:hover": { bgcolor: "transparent !important" } }}
//     >
//       {"Contents"}
//     </Button>

//     <Menu
//       anchorEl={anchorEl}
//       open={open}
//       onClose={() => handleClose()}
//       anchorOrigin={{
//         vertical: "bottom",
//         horizontal: "left",
//       }}
//       transformOrigin={{
//         vertical: "top",
//         horizontal: "left",
//       }}
//       slotProps={{
//         paper: {
//           sx: {
//             '&::-webkit-scrollbar': {
//               width: '0px',
//             },
//             borderRadius: 1
//           }
//         },
//         list: {
//           sx: {
//             py: 2,
//             pr: 2,
//             display: "flex",
//             flexDirection: "column",
//             gap: 2
//           }
//         }
//       }}
//     >
//       {menuOptions.map((option, index) => (
//         <MenuItem
//           key={index}
//           onClick={() => handleClose(option)}
//           disableRipple
//           className='para-4 font-weight-400'
//           sx={{
//             color: "var(--neutral-200)",
//             fontWeight: 400,

//             "&:hover": {
//               color: "var(--brand-100)",
//               background: "transparent"
//             }
//           }}
//           style={{ padding: "0px !important" }}
//         >
//           <Box
//             sx={{
//               width: 20,
//               height: 4,
//               borderRadius: "0px 99px 99px 0px",
//               marginRight: 1,
//               backgroundColor: "var(--neutral-400)",
//               transition: "background-color 0.3s",
//               '.MuiMenuItem-root:hover &': {
//                 backgroundColor: "var(--brand-100)"
//               },
//             }}
//           />
//           {option.label}
//         </MenuItem>
//       ))}
//     </Menu>
//   </>);
// };

const ShareholderInformationTab = () => {
  // const sections = data.fields?.investor_sections || [];

  // const Section_1 = sections[0];
  // const Section_2 = sections[1];
  // const Section_3 = sections[2];
  // const Section_4 = sections[3];
  // const Section_5 = sections[4];
  // const Section_6 = sections[5];
  // const Section_7 = sections[6];
  // const Section_8 = sections[7];
  // const Section_9 = sections[8];
  // const Section_10 = sections[9];
  // const Section_11 = sections[10];
  // const Section_12 = sections[11];
  // const Section_13 = sections[12];
  // const Section_14 = sections[13];
  // const Section_15 = sections[14];
  // const Section_16 = sections[15];
  // const Section_17 = sections[16];
  // const Section_18 = sections[17];
  // const Section_19 = sections[18];
  // const Section_20 = sections[19];

  // const formsList = [
  //   {
  //     label: "Nomination Form SH-13",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-03/sh-13_0.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Cancellation/Change in Nomination Form SH-14",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-03/sh-14_0.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Transmission Form",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-03/transmission-form.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Indemnity & Affidavit for Loss/Misplace of Share Certificate(s)",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-03/indemnity-affidavit-for-loss-misplace-of-share-certificate_1.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Form IEPF 5",
  //     value: "https://www.iepf.gov.in/IEPF/corporates.html",
  //     icon: <TopLeftIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "IEPF Refund",
  //     value: "https://www.iepf.gov.in/IEPF/refund.html",
  //     icon: <TopLeftIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "PAN/Bank Account registration form",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-03/pan-bank-account-registration-form_0.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Registration of email id",
  //     value: "https://www.drreddys.com/investor#investor-services#shareholder-information",
  //     icon: <TopLeftIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Form ISR-1 - Request for registering the PAN/KYC details",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-03/indemnity-affidavit-for-loss-misplace-of-share-certificate_0.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Form ISR-2 - Confirmation of signature of securities holder by the Banker",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-03/form-isr-2_confirmation-of-signature-of-securities-holder-by-the-banker_0.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Form ISR-3 - Declaration for opting out of Nomination",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-03/form-isr-3_declaration-for-opting-out-of-nomination.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Form ISR-4 - Request for Issue of Duplicate Share Certificates and other certificates",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2022-06/Form%20ISR-4-Request%20for%20Issue%20of%20Duplicate%20Share%20Certificates%20and%20other%20certificates.pdf",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   },
  //   {
  //     label: "Intimation of TDS and Dividend",
  //     value: "https://www.drreddys.com/cms/cms/sites/default/files/2024-06/Communication%20to%20shareholdersFinal.docx",
  //     icon: <DownloadIcon style={{ marginLeft: 12 }} />
  //   }
  // ];

  // const handleOptionClick = (value: string) => {
  //   window.open(value, '_blank');
  // };

  // const shareholderServicesList = [
  //   {
  //     label: "Shareholder Rights",
  //     value: "shareholder_rights",
  //   },
  //   {
  //     label: "I. Transfer of shares",
  //     value: "transfer_of_shares",
  //   },
  //   {
  //     label: "II. Dematerialisation of Shares",
  //     value: "dematerialisation_of_shares",
  //   },
  //   {
  //     label: "III. Rematerialisation of Shares",
  //     value: "rematerialisation_of_shares",
  //   },
  //   {
  //     label: "IV. Nomination Facility",
  //     value: "nomination_facility",
  //   },
  //   {
  //     label: "V. Transmission of Shares",
  //     value: "transmission_of_shares",
  //   },
  //   {
  //     label: "VI. Change of Name and Address",
  //     value: "change_of_name_and_address",
  //   },
  //   {
  //     label: "VII. Change in status from Resident to Non-Resident",
  //     value: "resident_to_non_resident",
  //   },
  //   {
  //     label: "VIII. Change in status from Non-Resident to Resident",
  //     value: "non_resident_to_resident",
  //   },
  //   {
  //     label: "IX. Dividend and Matured Debentures",
  //     value: "dividend_matured_debentures",
  //   },
  //   {
  //     label: "X. Loss/Misplacement of Share Certificate(s)",
  //     value: "loss_of_share_certificates",
  //   },
  //   {
  //     label: "XI. Sub-division of Shares",
  //     value: "subdivision_of_shares",
  //   },
  //   {
  //     label: "XII. Share Certificates of Amalgamated Companies",
  //     value: "amalgamated_share_certificates",
  //   },
  //   {
  //     label: "XIII. Power of Attorney",
  //     value: "power_of_attorney",
  //   },
  //   {
  //     label: "XIV. Registration of Email ID",
  //     value: "registration_of_email",
  //   },
  //   {
  //     label: "XV. Registration of PAN/Bank/KYC/Details of Nomination details",
  //     value: "registration_of_pan_bank_kyc",
  //   },
  //   {
  //     label: "Investor/Shareholder Documents",
  //     value: "investor_documents",
  //   },
  //   {
  //     label: "XVI. Taxation on Dividend Income",
  //     value: "taxation_on_dividend_income",
  //   },
  //   {
  //     label: "Shareholder contact information",
  //     value: "shareholder_contact_information",
  //   }
  // ];

  // const handleOptionClick1 = (value: string) => {
  //   const section = document.getElementById(`${value}`);
  //   if (section) {
  //     section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  //   }
  // };

  return (
  // <>

  //   <Box className="tabs-mobile-spacing" sx={{ display: "flex", alignItems: "center", textAlign: "center" }}>
  //     <ShareholderMenuDropdown menuOptions={shareholderServicesList} onSelect={handleOptionClick1} />
  //     <Divider sx={{ height: "-webkit-fill-available" }} orientation='vertical' />
  //     <Button startIcon={<DownloadIcon />} endIcon={<></>} variant="secondary_button" href={'https://www.drreddys.com/investor#investor-services#investor-handbook'} openInNewTab sx={{ maxWidth: "fit-content", padding: "8px 16px !important", "&:hover": { bgcolor: "transparent !important" } }}>{"Handbook"}</Button>
  //     <Divider sx={{ height: "-webkit-fill-available" }} orientation='vertical' />
  //     <FilterDropdown
  //       variant='secondary_button'
  //       menuOptions={formsList}
  //       onSelect={handleOptionClick}
  //       defaultValue=""
  //       label="Download Forms"
  //       sx={{ padding: "8px 16px !important", "&:hover": { bgcolor: "transparent !important" } }}
  //     />
  //   </Box>

  //   {Section_1 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 8 }}>
  //       <Box mb={{ xs: 3, lg: 9 }}>
  //         <Typography variant="h2" className="h2 text-global">
  //           {Section_1.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Grid container rowSpacing={2} columnSpacing={{ xs: 0, lg: 8 }}>
  //         <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
  //           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
  //             <Typography className="para-2 font-weight-400 text-gray" variant="body1">
  //               {Section_1.fields?.description}
  //             </Typography>
  //           </Box>
  //         </Grid>

  //         <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
  //           {Section_1.fields?.share_transfer_information_list?.map((agent, index) => (
  //             <Box
  //               key={index}
  //               sx={{
  //                 borderRadius: 2,
  //                 backgroundColor: '#F7F7F7',
  //                 p: { xs: 2, lg: 3 },
  //                 display: 'flex',
  //                 flexDirection: 'column',
  //                 gap: { xs: 1.75, lg: 2 },
  //               }}
  //             >
  //               <Typography
  //                 className="para-1 font-weight-700 text-global"
  //                 variant="h6"
  //                 mb={{ xs: 3.5, lg: 4 }}
  //               >
  //                 {agent.fields.title}
  //               </Typography>

  //               <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                 {agent.fields.name}
  //               </Typography>
  //               <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                 {agent.fields.address}
  //               </Typography>
  //               <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                 {agent.fields.phone}
  //               </Typography>
  //               <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                 {agent.fields.fax}
  //               </Typography>
  //               <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                 {agent.fields.email}
  //               </Typography>
  //             </Box>
  //           ))}
  //         </Grid>
  //       </Grid>
  //     </Box>
  //   )}

  //   {Section_2 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 3 }} id={Section_2.fields.value}>
  //       <Box mb={{ xs: 3, lg: 5 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_2.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_2.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_3 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_3.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_3.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_3.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_4 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_4.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_4.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_4.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_5 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_5.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_5.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_5.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_6 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_6.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_6.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_6.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_7 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_7.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_7.fields?.title}
  //         </Typography>
  //       </Box>

  //       {Section_7.fields?.sections.map((ele, index) => (
  //         <Box key={index} {...(index !== (Section_7.fields?.sections.length - 1) ? { mb: { xs: 3, lg: 6 } } : {})}>
  //           <Typography
  //             variant="h4"
  //             className="h4 text-global font-weight-400"
  //             mb={{ xs: 3, lg: 4 }}
  //             dangerouslySetInnerHTML={{
  //               __html: ele.title || '',
  //             }}
  //           />
  //           <Typography
  //             variant="body2"
  //             className="para-2 text-gray"
  //             dangerouslySetInnerHTML={{
  //               __html: ele.description || '',
  //             }}
  //           />
  //         </Box>
  //       ))}

  //     </Box>
  //   )}

  //   {Section_8 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_8.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_8.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_8.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_9 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_9.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_9.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_9.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_10 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_10.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_10.fields?.title}
  //         </Typography>
  //       </Box>

  //       {Section_10.fields?.sections.map((ele, index) => (
  //         <Box key={index} {...(index !== (Section_10.fields?.sections.length - 1) ? { mb: { xs: 3, lg: 6 } } : {})}>
  //           <Typography
  //             variant="h4"
  //             className="h4 text-global font-weight-400"
  //             mb={{ xs: 3, lg: 4 }}
  //             dangerouslySetInnerHTML={{
  //               __html: ele.title || '',
  //             }}
  //           />
  //           <Typography
  //             variant="body2"
  //             className="para-2 text-gray"
  //             dangerouslySetInnerHTML={{
  //               __html: ele.description || '',
  //             }}
  //           />
  //         </Box>
  //       ))}

  //     </Box>
  //   )}

  //   {Section_11 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_11.fields.value}>
  //       <TableContainer component={Paper} sx={{ overflowX: "auto", boxShadow: 'none', border: "1px solid #BFBFBF", borderRadius: "8px" }}>
  //         <Table>
  //           <TableHead sx={{ backgroundColor: "#F5F5F5" }}>
  //             <TableRow>
  //               <TableCell>
  //                 <ReddyTypography variant="B1"><strong>Sr.No</strong></ReddyTypography>
  //               </TableCell>
  //               <TableCell>
  //                 <ReddyTypography variant="B1"><strong>Documents</strong></ReddyTypography>
  //               </TableCell>
  //               <TableCell>
  //                 <ReddyTypography variant="B1"><strong>Remarks</strong></ReddyTypography>
  //               </TableCell>
  //             </TableRow>
  //           </TableHead>
  //           <TableBody>
  //             {Section_11.fields.table_data.map((item, index) => (
  //               <TableRow key={index}>
  //                 <TableCell>
  //                   <ReddyTypography variant="B3">{index + 1}</ReddyTypography>
  //                 </TableCell>
  //                 <TableCell>
  //                   <ReddyTypography variant="B3">{item.documents}</ReddyTypography>
  //                 </TableCell>
  //                 <TableCell>
  //                   <ReddyTypography variant="B3">{item.remarks}</ReddyTypography>
  //                 </TableCell>
  //               </TableRow>
  //             ))}
  //           </TableBody>
  //         </Table>
  //       </TableContainer>
  //     </Box>
  //   )}

  //   {Section_12 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_12.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_12.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_12.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_13 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_13.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_13.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_13.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_14 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_14.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_14.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_14.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_15 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_15.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_15.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_15.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_16 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_16.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_16.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_16.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_17 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_17.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_17.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_17.fields?.description || '',
  //           }}
  //         />
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_18 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_18.fields.value}>
  //       {Section_18.fields.pdfs_list_data.map((item, index) => (
  //         <Box sx={{ paddingBlock: "16px", borderBottom: "1px solid #EAEAEA" }} key={index}>
  //           <a
  //             href={item.link}
  //             target="_blank"
  //             rel="noopener noreferrer"
  //             style={{ color: "initial", display: "inline-block", width: "100%", height: "100%" }}
  //           >
  //             <Box
  //               sx={{
  //                 padding: "16px",
  //                 borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
  //                 ":hover": {
  //                   backgroundColor: "#FAF7FF",
  //                 }
  //               }}
  //             >
  //               <ReddyTypography sx={{ mb: "8px" }} variant="Tg">{`PDF`}</ReddyTypography>
  //               <ReddyTypography sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} variant="B2" fontWeight={700}>
  //                 {item.title}
  //                 <img src={arrowRight.src} alt={item.title} width="24px" height="24px" />
  //               </ReddyTypography>
  //             </Box>
  //           </a>
  //         </Box>
  //       ))}
  //     </Box>
  //   )}

  //   {Section_19 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 15 }} id={Section_19.fields.value}>
  //       <Box mb={{ xs: 3, lg: 6 }}>
  //         <Typography variant="h3" className="h3 text-global">
  //           {Section_19.fields?.title}
  //         </Typography>
  //       </Box>

  //       <Box>
  //         <Typography
  //           variant="body2"
  //           className="para-2 text-gray"
  //           dangerouslySetInnerHTML={{
  //             __html: Section_19.fields?.description || '',
  //           }}
  //         />
  //         {Section_19.fields.pdfs_list_data.map((item, index) => (
  //           <Box sx={{ paddingBlock: "16px", borderBottom: "1px solid #EAEAEA" }} key={index}>
  //             <a
  //               href={item.link}
  //               target="_blank"
  //               rel="noopener noreferrer"
  //               style={{ color: "initial", display: "inline-block", width: "100%", height: "100%" }}
  //             >
  //               <Box
  //                 sx={{
  //                   padding: "16px",
  //                   borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
  //                   ":hover": {
  //                     backgroundColor: "#FAF7FF",
  //                   }
  //                 }}
  //               >
  //                 <ReddyTypography sx={{ mb: "8px" }} variant="Tg">{`PDF`}</ReddyTypography>
  //                 <ReddyTypography sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} variant="B2" fontWeight={700}>
  //                   {item.title}
  //                   <img src={arrowRight.src} alt={item.title} width="24px" height="24px" />
  //                 </ReddyTypography>
  //               </Box>
  //             </a>
  //           </Box>
  //         ))}
  //       </Box>
  //     </Box>
  //   )}

  //   {Section_20 && (
  //     <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 8 }} mb={{ xs: 9, lg: 25 }} id={Section_20.fields.value}>
  //       <Box mb={{ xs: 5, lg: 7 }}>
  //         <Typography variant='h2' className='h2 text-global'>{Section_20.fields.title}</Typography>
  //       </Box>
  //       <Grid container rowSpacing={2} columnSpacing={{ xs: 0, lg: 8 }}>
  //         {Section_20.fields.share_transfer_information_list?.map((agent, index) => (
  //           <Grid key={index} size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
  //             <Box sx={{ borderRadius: "8px", background: "#F7F7F7", padding: { xs: 2, lg: 3 }, display: "flex", flexDirection: "column" }}>
  //               <Typography className="para-1 font-weight-700 text-global" variant="h6" mb={{ xs: 3.5, lg: 4 }}>
  //                 {agent.fields.title}
  //               </Typography>

  //               <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: "14px", lg: "16px" } }}>
  //                 <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                   {agent.fields.name}
  //                 </Typography>
  //                 <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                   {agent.fields.address}
  //                 </Typography>
  //                 <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                   {agent.fields.phone}
  //                 </Typography>
  //                 <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                   {agent.fields.fax}
  //                 </Typography>
  //                 <Typography className="para-2 font-weight-400 text-global" variant="body1">
  //                   {agent.fields.email}
  //                 </Typography>
  //               </Box>
  //             </Box>
  //           </Grid>
  //         ))}
  //       </Grid>
  //     </Box>
  //   )}
  // </>
  'Shareholder information'
  );
};

export default ShareholderInformationTab;