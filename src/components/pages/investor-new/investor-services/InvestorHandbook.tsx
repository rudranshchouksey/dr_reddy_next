"use client";

import React, { useEffect, useState } from "react";
import { Box, Skeleton, useTheme, useMediaQuery, TableContainer, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import Paper from '@mui/material/Paper';
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowRight from '@/assets/images/arrow-right-solid.svg';
import Table from '@mui/material/Table';

interface ReportItem {
  id?: string;
  attributes: {
    title?: string;
    field_inventoryfiletype: string;
    changed: string;
    field_amalgamationyear: string;
  };
  relationships?: {
    field_file?: {
      data?: {
        id: string;
      };
    };
  };
  fileUrl?: string;
}

const InvestorHandbook = () => {
  const [certificates, setCertificates] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);


  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const endpoint = "/jsonapi/node/handbook_files?include=field_file&page[limit]=1000&sort=-created";
        const response = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(endpoint)}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });

        if (!response.ok) throw new Error("Failed to fetch certificates");

        const data = await response.json();
        const reports: ReportItem[] = data.data || [];
        const included = data.included || [];

        const reportsWithFileUrl = reports.map((report) => {
          const fileId = report.relationships?.field_file?.data?.id;
          const file = included.find((f: { id: string }) => f.id === fileId);
          const fileUrl = file?.attributes?.uri?.url || "";
          return { ...report, fileUrl };
        });

        setCertificates(reportsWithFileUrl);

      } catch (error) {
        console.error("Error fetching certificates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);


  // const formatDate = (dateStr: string) => {
  //   return new Date(dateStr).toLocaleDateString("en-GB", {
  //     day: "2-digit",
  //     month: "short",
  //     year: "numeric",
  //   });
  // };

  if (loading) {
    return <Skeleton variant="rectangular" width="100%" height={200} />;
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "100px" }}>
      <Box mx={{ xs: 2, lg: 0 }}>
        <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} alignItems={{ xs: "left", lg: "center" }} justifyContent="space-between" pb="60px">
          <ReddyTypography variant="H2">{"Investor Handbook"}</ReddyTypography>
        </Box>
        <Box sx={{
          '& ul, & ol': {
            marginLeft: "30px"
          }
        }}>
          <ReddyTypography variant="B2">Dr. Reddy’s Laboratories Limited (the Company) has appointed M/s. Bigshare Services Private Limited as its Registrar and Transfer Agent (RTA) for handling all matters relating to its shares (both in physical and demat mode). All matters relating to the shares of the Company such as transmission, dematerialisation, rematerialisation, dividend, change of address, etc., related correspondence and queries may be addressed to:</ReddyTypography>
          <br /> <br />
          <ReddyTypography variant="B1" fontWeight={700}>Registrar and Transfer Agent (RTA)</ReddyTypography>
          <ReddyTypography variant="B2">Bigshare Services Private Limited</ReddyTypography>
          <ReddyTypography variant="B2">(CIN: U99999MH1994PTC076534)</ReddyTypography>
          <ReddyTypography variant="B2">306, Right Wing, 3rd Floor, Amrutha Ville,</ReddyTypography>
          <ReddyTypography variant="B2">Opp. Yashoda Hospital, Somajiguda, Rajbhavan Road,</ReddyTypography>
          <ReddyTypography variant="B2">Hyderabad 500 082</ReddyTypography>
          <ReddyTypography variant="B2">Tel. 91-040-23370295/40144582/40144967</ReddyTypography>
          <ReddyTypography variant="B2"></ReddyTypography>
          <ReddyTypography variant="B2">Email: bsshyd@bigshareonline.com</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>Shareholders’ Rights</ReddyTypography>
          <ol>
            <li><ReddyTypography variant="B2">To receive shares on allotment.</ReddyTypography></li>
            <li><ReddyTypography variant="B2">To receive copies of the Annual Report containing the Balance Sheet, the statement of Profit & Loss and the Auditor’s Report and any other correspondences through email or through physical mode (as may be preferred).</ReddyTypography></li>
            <li><ReddyTypography variant="B2">To participate and vote at general meetings either personally or through a proxy/authorised representative.</ReddyTypography></li>
            <li><ReddyTypography variant="B2">To receive dividends in due time once approved at general meetings.</ReddyTypography></li>
            <li><ReddyTypography variant="B2">To inspect the statutory registers and documents as may be permitted under the law.</ReddyTypography></li>
            <li><ReddyTypography variant="B2">To receive corporate benefits like rights, bonus, etc., once approved.</ReddyTypography></li>
            <li><ReddyTypography variant="B2">Other rights as specified in the statutory enactments.</ReddyTypography></li>
          </ol>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>I. Transfer of Shares</ReddyTypography>
          <ReddyTypography variant="B2">Pursuant to Regulation 40 of SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015, as amended vide Notification No. SEBI/LAD-NRO/GN/2018/24 dated June 8, 2018 and Press Release No: 49/2018 dated December 3, 2018, members may please note that, with effect from April 1, 2019, transfer of shares (except transmission and transposition of shares) shall be carried out in dematerialised form only. Shareholders are therefore requested to dematerialise their shares held in physical mode with a Depository Participant for effecting any transfer of shares. However, the transfer deed(s) lodged with the Company or RTA on or before March 31, 2019, and returned due to deficiency in the documents may be re-lodged for transfer even after the said deadline.</ReddyTypography>
          <ReddyTypography variant="B2">Notwithstanding the above, shareholders may continue to hold shares in physical form even after April 01, 2019.</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>II. Dematerialisation of Shares</ReddyTypography>
          <ReddyTypography variant="B2">Dematerialisation is the process by which securities held in physical form are cancelled, and the ownership thereof is entered into and retained in a fungible form in a depository by way of electronic balances.</ReddyTypography>
          <ReddyTypography variant="B2">In order to dematerialise the shares, the shareholder has to open a demat account with any Depository Participant (DP) and obtain a DPID & Client ID number. Dematerialisation Request Form (DRF) has to be filled up by the shareholder and signed in the same sequence of names as appearing in the concerned share certificate registered in the Company’s records and submitted to DP along with the original physical share certificate(s).</ReddyTypography>
          <ReddyTypography variant="B2">The DP will send an electronic request through the Depository to the Registrar and Transfer Agent (RTA), and simultaneously, the DP will forward the DRF and the share certificate(s) to the RTA with a request letter to confirm the demat request. After verifying the documents received from the DP and the shareholder signature(s), the RTA will confirm the demat request to the Depository.</ReddyTypography>
          <ReddyTypography variant="B2">After receiving the confirmation from the Depository, the DP will credit the shares to the shareholder(s) demat account.</ReddyTypography>
          <ReddyTypography variant="B2">
            In case of name mismatch/transposition of names, the shareholder will be required to submit a declaration to the DP in the format available with respective DP. Additional documents as under in support of/for rectifying the mismatch of names may also be sought from the shareholder in line with the SEBI circular no. SEBI/HO/MIRSD/RTAMB/CIR/P/2019/122 dated November 5, 2019, namely:
            <ol>
              <li>Copy of Passport</li>
              <li>Copy of legally recognized marriage certificate</li>
              <li>Copy of gazette notification regarding the change in name</li>
              <li>Copy of Aadhar Card</li>
              <li>Any other document, on case to case basis</li>
            </ol>
          </ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>III. Rematerialisation of Shares</ReddyTypography>
          <ReddyTypography variant="B2">Every shareholder has the option of holding their shares in electronic or in physical form. Along with demat, they also have the option of converting their shareholding from electronic to the physical form. Rematerialisation is the process through which shares held in demat form are converted into the physical form in the form of share certificate(s). The procedure is similar to that of Dematerialisation. The shareholder has to submit a Rematerialisation Request Form (RRF) to their Depository Participant (DP). The DP will send an electronic request through the Depository to the Registrar and Transfer Agent (RTA), and simultaneously, the DP will forward the RRF to the RTA with a request letter to confirm the remat request. After receiving a request from the DP, the RTA will issue the physical share certificate(s) to the shareholder. The demat account of the shareholder will accordingly be debited post rematerialisation of the shares. However, please note that with effect from April 1, 2019, transfer of shares will only be in dematerialised form.</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>IV. Nomination Facility</ReddyTypography>
          <ReddyTypography variant="B2">Section 72 of the Companies Act, 2013 provides the facility of nomination to shareholders. This facility is mainly useful for individuals holding shares in sole name. In the case of joint holding of shares by individuals, the nomination will be effective only in the event of the death of all joint holders.</ReddyTypography>
          <ReddyTypography variant="B2">In the case of shareholders holding shares in single name and physical form, the shareholder can avail the nomination facility by submitting the prescribed Form SH-13, duly filled in and signed, along with a self-attested copy of any of the following document in support of proof of identification of the proposed nominee(s): Aadhar Card / PAN Card / Passport / Voter Identity Card to our Registrar and Transfer Agent (RTA). If the nomination form is in order, the RTA will register the nomination and send a confirmation to the shareholder. In case of joint holding, joint holders shall together appoint the nominee and submit the prescribed form and document. Shareholders may cancel/vary nomination made by them by submitting Form SH-14, duly filled in and signed, to the RTA.</ReddyTypography>
          <ReddyTypography variant="B2">The prescribed forms SH-13 and SH-14 are available below for download on this webpage.</ReddyTypography>
          <ReddyTypography variant="B2">In the case of shares held in demat mode, the shareholder has to approach their Depository Participant (DP) for making a nomination in respect of the shares held by them.</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>V. Transmission of Shares</ReddyTypography>
          <ReddyTypography variant="B2">In case of the shareholders holding shares in single name and physical form and in the unfortunate event of the death of such single holder, the legal heir(s)/nominee entitled to transmission of shares would be required to inter alia furnish the following documents in order to claim such shares and become the shareholder of the Company.</ReddyTypography>
          <ReddyTypography variant="B2">
            <ol>
              <li>Original/Certified true copy of Succession Certificate/Letter of Administration/ Probate of Will (in case of a nomination, these are not required);</li>
              <li>Original/Certified true copy of the death certificate of the deceased shareholder;</li>
              <li>Claimant(s) signature(s) duly attested by their nationalized bank manager on bank’s letterhead mentioning the bank manager’s name, address, employee code and telephone number;</li>
              <li>Original share certificate(s);</li>
              <li>Form for transmission of shares duly filled and signed;</li>
              <li>Self-attested copy of Permanent Account Number (PAN) card of the claimant(s);</li>
              <li>Copy of claimant(s) proof of residence: electricity bill/telephone bill (not more than three months old) /Voter ID/Aadhar card/Passport duly verified by the bank;</li>
              <li>Request letter duly signed by the claimant(s).</li>
            </ol>
          </ReddyTypography>
          <ReddyTypography variant="B2">
            In case of joint holding(s), in the event of the death of one shareholder, the surviving shareholder(s) are required to submit the following documents.
            <ol>
              <li>Request letter duly signed;</li>
              <li>Self-attested copy of PAN card of the claimant(s);</li>
              <li>Original/Certified true copy of the death certificate of the deceased shareholder;</li>
              <li>Copy of surviving shareholder’s proof of residence: electricity bill/telephone bill (not more than three months old) /Voter ID/Aadhar card/Passport duly verified by the bank;</li>
              <li>Original Share Certificate(s);</li>
              <li>Form for transmission of shares duly filled and signed.</li>
            </ol>
            On receipt of the above documents and on being satisfied with the identity of the legal heir(s)/nominee/surviving shareholder, the Company would take the necessary action as appropriate. However, the Company may seek additional documents/information from the claimants if so required.
          </ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>VI. Change of Name and Address</ReddyTypography>
          <ReddyTypography variant="B1" fontWeight={700}>A) Change in Name</ReddyTypography>
          <ReddyTypography variant="B2">
            If the shares are in physical form, the shareholder shall send a request letter duly signed as per the specimen signatures registered with the Company/ Registrar and Transfer Agent together with the following self-attested documents:
            <ol>
              <li> Gazette Notification for the name change, marriage certificate, other identity proof etc. for change or variations in name in various documents, share certificates etc.</li>
              <li>Affidavit for change or variations in name in various documents (PAN/Aadhar etc.), share certificates. If the shares are in demat mode, the shareholder can approach their Depository Participant (DP) to effect the change of name</li>
            </ol>
          </ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>B) Change of Address</ReddyTypography>
          <ReddyTypography variant="B2">
            If the shares are in physical form, the shareholder shall send a request letter duly signed by all the registered holder(s) as per the specimen signatures registered with the Company/ Registrar and Transfer Agent together with the following self-attested documents as proof of residence (of both present and previous addresses) and photo identity:
            <ol>
              <li> Copy of electricity bill/telephone bill (not more than three months old)/voter ID card/driving license/passport/Aadhar card of the sole/first named shareholder; and</li>
              <li>Self-attested copy of PAN Card of all the holders of sharesIf the shares are in demat mode, the shareholder can approach their Depository Participant (DP) to effect the change of address.</li>
            </ol>
          </ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>VII. Change in status from Resident to Non-Resident</ReddyTypography>
          <ReddyTypography variant="B2">If the shares are held in physical mode, the shareholders has to inform the Company/ Registrar and Transfer Agent (RTA) by sending a request letter duly signed as per the specimen signature registered with the Company/RTA together with the following documents for change in his/her status from Resident to Non-Resident.
            <ol>
              <li>Self-attested copy of registered address proof as per Company/RTA records and new/foreign address proof and passport copy duly self-attested.</li>
              <li>A declaration that they have complied and will continue to comply with requirements under FEMA.</li>
              <li>Permission from the Reserve Bank of India, if applicable</li>
            </ol>
            If the shares are in demat mode, the shareholder can approach their Depository Participant (DP) to effect the change in status.
          </ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>VIII. Change in status from Non-Resident to Resident</ReddyTypography>
          <ReddyTypography variant="B2">
            If the shares are held in physical mode, the shareholder has to inform the change in status to the Company/Registrar and Transfer Agent (RTA) by sending a request letter duly signed as per the specimen signature registered with the Company/RTA along with relevant documentation and a confirmation from the bank effecting such change.
          </ReddyTypography>
          <ReddyTypography variant="B2">If the shares are in demat mode, the shareholder can approach their Depository Participant (DP) to effect the change in status.</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>IX. Dividend and Matured Debentures</ReddyTypography>
          <ReddyTypography variant="B1" fontWeight={700}>A) National Electronic Clearing Service (NECS) Facility for remittance of Dividend electronically</ReddyTypography>
          <ReddyTypography variant="B2">Under this facility, shareholders can receive dividend electronically by way of direct credit to their bank account. With this service, problems such as loss of dividend warrants during postal transit/fraudulent encashment are avoided. This also expedites credit of dividend directly to the shareholder’s account as compared to the payment through physical dividend warrant.</ReddyTypography>
          <ReddyTypography variant="B2">To avail the NECS facility, shareholders holding shares in the physical form need to send their NECS Mandate Form, duly filled in, to the Company’s RTA. However, if shares are held in dematerialized form, NECS mandate has to be sent to the concerned DP directly, in the format prescribed by the DP.</ReddyTypography>
          <ReddyTypography variant="B2">In case of change in bank account details where the shares are held in demat mode, the shareholder can approach their DP to effect such change. Where the shares are held in physical form, the shareholder shall send a request letter duly signed by all the registered holder(s) as per the specimen signatures, as registered with the Company, stating the new bank account details along with original cancelled cheque leaf bearing the name of the shareholder.</ReddyTypography>
          <br />
          <ReddyTypography variant="B1" fontWeight={700}>B) Unpaid/Unclaimed Dividend and Interest on Debentures and Redemption amount on Debentures.</ReddyTypography>
          <ReddyTypography variant="B2">Shareholders/Debenture holders, who have not claimed their unpaid/unclaimed dividends /interest/redemption amount and which have not yet been transferred to IEPF, can write to the company’s RTA for making a valid claim for the unclaimed dividends/interest/redemption amount.</ReddyTypography>
          <ReddyTypography variant="B2">A request letter duly signed by the holder as per the specimen signature registered with the Company/RTA can be submitted to our Company/RTA with details of folio number (in case the shares are in physical mode) or DPID & Client ID number (in case the shares are in demat mode) and number of shares. The shareholder shall also furnish the particulars of the year for which the dividend/interest/redemption amount was not received. The Company shall verify through its records to verify the claim. If found true, but if the validity period of the dividend warrant has expired i.e. three months, the amount would be paid through NEFT/RTGS, and the shareholder is required to return the original warrant. In case, the shareholder does not have the original dividend warrant, then the amount would be paid through NEFT/RTGS after completion of certain additional formalities, in this regard.</ReddyTypography>
          <ReddyTypography variant="B2">Under both the circumstances, the shareholder would have to provide his bank account details along with original cancelled cheque leaf bearing the name of the shareholder.</ReddyTypography>
          <ReddyTypography variant="B2">As per section 125 of the Companies Act, 2013, the dividend/interest/redemption amount, which are unclaimed for seven years, will be transferred to the Investor Education and Protection Fund (IEPF).</ReddyTypography>
          <ReddyTypography variant="B2">Shareholders/debenture holders are requested to claim the dividend(s)/interest/redemption amount before they are statutorily transferred to the IEPF.</ReddyTypography>
          <ReddyTypography variant="B2">The information on unclaimed dividend/interest/redemption amount is available on the company’s website www.drreddys.com</ReddyTypography>
          <br />
          <ReddyTypography variant="B1" fontWeight={700}>C) Process for claiming shares and unpaid/unclaimed dividends/interest/redemption transferred to IEPF</ReddyTypography>
          <ReddyTypography variant="B2">As per section 124(6) of the Companies Act, 2013 and Investor Education and Protection Fund Authority (Accounting, Audit, Transfer and Refund) Rules, 2016, as amended, all shares in respect of which dividend has not been paid or claimed for seven consecutive years or more shall be transferred by the company in the name of IEPF.</ReddyTypography>
          <ReddyTypography variant="B2">Details of equity shares and unclaimed dividends/interest/redemption amount liable to be transferred to IEPF are available on the company’s website: www.drreddys.com</ReddyTypography>
          <ReddyTypography variant="B2">Any person, whose shares and unpaid/unclaimed dividends/interest/redemption amount are transferred to the IEPF may claim the shares and unpaid/unclaimed dividends/interest/ redemption amount directly from the IEPF by submitting Form IEPF-5 online. The web Form IEPF-5, along with an instruction kit is available on the website of IEPF Authority - http://www.iepf.gov.in/IEPF/corporates.html.</ReddyTypography>
          <ReddyTypography variant="B2">Steps to be followed AFTER online submission of Form IEPF 5:</ReddyTypography>
          <ReddyTypography variant="B2">After online submission of Form IEPF-5, the claimant is required to send the following physical documents immediately to the Nodal Officer of the Company at Dr. Reddy’s Laboratories Ltd., 8-2-337, Road No. 3, Banjara Hills Hyderabad, Telangana, India – 500 034 for verification of the claim:</ReddyTypography>
          <br /><br />

          <TableContainer component={Paper} sx={{ overflowX: "auto", boxShadow: 'none', border: "1px solid #BFBFBF", borderRadius: "8px", width: '100%' }}>
            <Table>
              <TableHead sx={{ backgroundColor: "#F5F5F5" }}>
                <TableRow>
                  <TableCell><ReddyTypography variant="B1" fontWeight={700}>S.No.</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B1" fontWeight={700}>Documents</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B1" fontWeight={700}>Remarks</ReddyTypography></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">1</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Self-attested Copy of Form IEPF -5</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">In case of joint holders, all joint holders are required to sign Form IEPF-5</ReddyTypography></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">2</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Acknowledgement Receipt of Form IEPF-5 (MCA Challan)</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">As generated against the SRN on MCA portal after filing form IEPF-5</ReddyTypography></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">3</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Indemnity Bond	</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">
                    Indemnity Bond (original) dated and signed by claimant and witnesses:
                  </ReddyTypography>
                    <ul>
                      <li>In case the market value of shares and the dividend amount is more than Rs. 10,000/- Indemnity Bond is required on a non-judicial stamp paper with the amount of stamp duty to be paid as per state laws.</li>
                      <li>In case the amount of claim is Rs. 10,000/- or less, Indemnity bond can be executed on a plain paper.</li>
                      <li>Dividend/interest/redemption amount has to be correctly and clearly mentioned.</li>
                      <li>In case of joint holders, all joint holders are required to sign the Indemnity Bond.</li>
                      <li>Please refer IEPF.gov.in for the latest format of Indemnity Bond.</li>
                    </ul>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">4</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Advance Receipt</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">
                    <ul>
                      <li>Advance Receipt (in original) with complete particulars filled in (i.e. details of dividend amount and no. of shares) duly signed & dated by claimant & 2 witnesses along with their addresses.</li>
                      <li>No of shares and Dividend /interest/redemption amount has to be correctly and clearly mentioned.</li>
                      <li>In case of joint holders, all joint holders are required to sign the Advance receipt.</li>
                      <li>Please refer IEPF.gov.in for the latest format of Advance Receipt.</li>
                    </ul>
                  </ReddyTypography></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">5</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Proof of Entitlement</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">
                    <ul>
                      <li>Dividend warrant or self-attested copy of share certificate of claiming unpaid/unclaimed dividend</li>
                      <li>Original Share Certificate for shares and unclaimed/unpaid dividend transferred to IEPF.</li>
                      <li>In case of transmission - legal heir/ successor/nominee shall ensure that the transmission process is completed before filing any claim.</li>
                      <li>In case of loss of share certificate – please comply with the process of issue of duplicate share certificate before filing any claim.</li>
                    </ul>
                  </ReddyTypography></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">6</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Self-attested copy of Aadhar Card</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">In case of joint holding, self-attested copy of Aadhar Card of all the joint holders</ReddyTypography></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">7</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Self-attested copy of Pan Card</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">In case of joint holding, self-attested copy of Pan Card of all the joint holders
                  </ReddyTypography></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">8</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Self-attested copy of Client Master List	</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">In case of joint holding, self-attested copy of Client Master List by all the joint holders or NOC from other holders, in case the individual demat account is being submitted.</ReddyTypography></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">9</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Original cancelled cheque leaf</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">If cheque leaf doesn’t have Name, Bank and Branch Name, IFSC Code etc. printed on it, copy of passbook, duly attested by the Bank can be submitted.</ReddyTypography></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><ReddyTypography variant="B2">10</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">Other Attachments</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B2">
                    <ul>
                      <li>In case of change in name and address from corresponding documents – Affidavit for change in name and address with necessary documents as stated in the section for change in name and address of the shareholder.</li>
                      <li>Copy of Passport, OCI and PIO card - For Foreigners and NRI</li>
                    </ul>
                  </ReddyTypography></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>X. Loss/Misplacement of Share Certificate(s)</ReddyTypography>
          <ReddyTypography variant="B2">
            The shareholder has to inform our Registrar and Transfer Agent immediately on the loss/misplacement of share certificate(s). The information should contain the folio number, the details of share certificates lost, number of shares and other particulars. The said information has to be signed by the shareholders in the same sequence, and as per the specimen signature recorded with the Company. RTA, after checking the details and verifying the signature, will mark a cautionary stop on the folio.
            The following procedure has to be followed for obtaining duplicate share certificate(s).
            <ol>
              <li>Execute an Indemnity (by all shareholder(s)) on ₹300/- non-judicial stamp papers and get it attested by the Bank Manager of a nationalized bank / Notary Public;</li>
              <li>Execute an Affidavit (by all shareholder(s)) on ₹300/- non-judicial stamp papers and get it attested by a Bank Manager / Notary Public;</li>
              <li>Notarised copy of FIR / Police Complaint containing information of shareholder, holding details, folio number and distinctive numbers of share certificate;</li>
              <li>The Company will publish a notice in the newspaper towards the loss/misplacement of share certificate(s). The RTA will inform the shareholder regarding charges of such advertisement, as these will have to be borne by the shareholder</li>
              <li>Self-attested copies of PAN card(s) and address proof of the shareholder(s) duly attested by the bank Manager along with bank seal, employee code etc.;</li>
              <li>Surety affidavit of the value equal to market value that of shares as on date of execution along with self-attested copies of PAN card and address proof of the Surety/Guarantor duly attested by the bank manager along with bank seal, employee code & branch code; (If the shares are transferred to IEPF – the ID proof of surety has to be also attested by the Notary);</li>
              <li>Request letter duly signed by all shareholder(s) as per the specimen signature registered with the Company/Registrar and Transfer Agent for the issue of duplicate share certificate(s).</li>
            </ol>
          </ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>XI. Sub-division of Shares</ReddyTypography>
          <ReddyTypography variant="B2">In the year 2001, the Company had sub-divided the shares of ₹10/- face value into the shares of ₹5/- face value.</ReddyTypography>
          <ReddyTypography variant="B2">Kindly note that the share certificate(s) of ₹10/- face value of Dr. Reddy’s Laboratories Ltd. is/are no longer valid.</ReddyTypography>
          <ReddyTypography variant="B2">The shareholder(s) who have not surrendered their shares certificate of ₹10/- face value, can surrender the share certificates to Registrar and Transfer Agent to claim the corresponding share certificates of ₹5/- face value of Dr. Reddy’s Laboratories Ltd.</ReddyTypography>
          <ReddyTypography variant="B2">In case the share certificate(s) of ₹10/- face value is/are not traceable, the shareholder can write to our Registrar and Transfer Agent for the issue of duplicate share certificate(s) of ₹ 5/- face value after complying with due formalities.</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>XII. Share Certificates of Amalgamated Companies</ReddyTypography>
          <ReddyTypography variant="B2">
            The following companies were amalgamated with Dr. Reddy’s Laboratories Ltd. on various dates:
            <ol>
              <li>Standard Equity Fund Ltd.</li>
              <li>Cheminor Drugs Ltd.</li>
              <li>American Remedies Ltd</li>
            </ol>
          </ReddyTypography>
          <ReddyTypography variant="B2">Kindly note that the share certificate(s) of Standard Equity Fund Ltd., Cheminor Drugs Ltd. and American Remedies Ltd. are no longer valid.</ReddyTypography>
          <ReddyTypography variant="B2">The shareholders who have not yet surrendered their share certificates of the above three Companies, can surrender the share certificates to our Registrar and Transfer Agent to claim the corresponding share certificates of ₹5/- face value of Dr. Reddy’s Laboratories Ltd.</ReddyTypography>
          <ReddyTypography variant="B2">In case the share certificate(s) of Standard Equity Fund Ltd., Cheminor Drugs Ltd. and American Remedies Ltd. is/are not traceable, the shareholder can write to our Registrar and Transfer Agent for the issue of corresponding duplicate share certificate(s) after complying with due formalities.</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>XIII. Power of Attorney</ReddyTypography>
          <ReddyTypography variant="B2">The Power of Attorney holder can submit a certified copy of the Power of Attorney (POA) given by the shareholder to our Registrar and Transfer Agent. The RTA will register the power of attorney and inform the registration number to the power of attorney holder. The power of attorney holder has to mention the registration number in all future correspondence with the RTA.</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>XIV. Registration of Email ID</ReddyTypography>
          <ReddyTypography variant="B2">The shareholders can register/update their email address with the Company on http://www.drreddys.com/investors/investor-services/shareholder-information/.aspx

            For any other queries, the shareholders can mail it to shares@drreddys.com / bsshyd@bigshareonline.com</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>XV. Registration of PAN/Bank/KYC/Details of Nomination details</ReddyTypography>
          <ReddyTypography variant="B2">Securities and Exchange Board of India (SEBI) vide Circular dated November 3, 2021, has made it mandatory for the holders of physical securities to furnish PAN, KYC details and details of nomination on or before April 1, 2023. Folios wherein any of the above said document(s)/details are not furnished on or before the said date, shall be frozen by the Registrar and Share Transfer Agent(“RTA”). A summary of the respective SEBI circular(s) is uploaded on here.</ReddyTypography>
          <ReddyTypography variant="B2">The shareholder has to submit the prescribed PAN/Bank Account/KYC details/Details of nomination and related registration form(s) either to shares@drreddys.com / bsshyd@bigshareonline.com</ReddyTypography>
          <br /><br />
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: isSmallScreen ? "repeat(1, 1fr)" : "repeat(1, 1fr)",
            gap: 3,
          }}
        >
          {certificates.map((item, index) => (
            <a
              key={item.id ?? index}
              href={item.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "initial",
                display: "inline-block",
                minHeight: "80px",
                height: "100%",
              }}
            >
              <Box
                sx={{
                  padding: "16px",
                  backgroundColor: "#EAEAEA",
                  borderRadius: "8px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <ReddyTypography
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                  variant="B2"
                  fontWeight={700}
                >
                  {item.attributes.title}
                  <img
                    src={arrowRight.src}
                    alt={item.attributes.title}
                    width="24px"
                    height="24px"
                  />
                </ReddyTypography>
                {/* <ReddyTypography variant="Tg">
                  PDF | {formatDate(item.attributes.changed)}
                </ReddyTypography> */}
              </Box>
            </a>
          ))}
        </Box>
        <br /><br />
        <Box>
          <ReddyTypography variant="B1" fontWeight={700}>Shareholder Contact information:</ReddyTypography>
          <ReddyTypography variant="B2">Corporate Secretarial</ReddyTypography>
          <ReddyTypography variant="B2">Dr. Reddy’s Laboratories Ltd.</ReddyTypography>
          <ReddyTypography variant="B2">8-2-337, Road No.3 Banjara Hills</ReddyTypography>
          <ReddyTypography variant="B2">Hyderabad – 500034</ReddyTypography>
          <ReddyTypography variant="B2">Tel. 91-40-49002900</ReddyTypography>
          <ReddyTypography variant="B2">Fax: 91-40-49002999</ReddyTypography>
          <ReddyTypography variant="B2">Email: shares@drreddys.com</ReddyTypography>
          <br /><br />
          <ReddyTypography variant="B1" fontWeight={700}>Shareholder Grievance Redressal Mechanism and Nodal Officer (IEPF)</ReddyTypography>
          <ReddyTypography variant="B2">For any queries/grievances/complaints/escalations relating to shares held in the Company, please contact:</ReddyTypography>
          <ReddyTypography variant="B2">Mr K Randhir Singh</ReddyTypography>
          <ReddyTypography variant="B2">Company Secretary & Compliance Officer</ReddyTypography>
          <ReddyTypography variant="B2">Dr. Reddy’s Laboratories Ltd.</ReddyTypography>
          <ReddyTypography variant="B2">8-2-337, Road No.3 Banjara Hills</ReddyTypography>
          <ReddyTypography variant="B2">Hyderabad - 500034</ReddyTypography>
          <ReddyTypography variant="B2">Tel. 91-40-49002075</ReddyTypography>
          <ReddyTypography variant="B2">Email: shares@drreddys.com</ReddyTypography>
        </Box>
      </Box>
    </Box>
  );
};

export default InvestorHandbook;