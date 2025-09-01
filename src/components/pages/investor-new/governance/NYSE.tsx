import React from "react";
import { Box, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";

const Nyse = () => {
  return (
    <Box className="main-wrp" sx={{ px: { sm: 'intial', lg: "0" } }}>
      <Box sx={{ mb: "64px" }}>
        <ReddyTypography sx={{ mb: "40px" }} variant="H2">Compliance with NYSE</ReddyTypography>
        <ReddyTypography variant="B2">Companies listed on the New York Stock Exchange (“NYSE”) must comply with certain standards regarding corporate governance as codified in Section 303A of the NYSE’s Listed Company Manual. Listed companies that are foreign private issuers (as such term is defined in Rule 3b-4 under the Securities Exchange Act of 1934, as amended (the “Exchange Act”)) are permitted to follow home country practice in lieu of the provisions of Section 303A, except that such companies are required to comply with the requirements of Sections 303A.06, 303A.11 and 303A.12(b) and (c), which are as follows:
        </ReddyTypography>
        <ul className="show-list-markers" style={{ paddingLeft: "30px", marginTop: "10px" }}>
          <li><ReddyTypography variant="B2">establish an independent audit committee that has specified responsibilities;</ReddyTypography></li>
          <li><ReddyTypography variant="B2">provide prompt certification by its chief executive officer of any non-compliance with any corporate governance rules;</ReddyTypography></li>
          <li><ReddyTypography variant="B2">provide periodic written affirmations to the NYSE with respect to its corporate governance practices; and</ReddyTypography></li>
          <li><ReddyTypography variant="B2">provide a brief description of significant differences between its corporate governance practices and those followed by U.S. companies.</ReddyTypography></li>
        </ul>
      </Box>

      <Box>
        <TableContainer className="table-vertical-alignTop" component={Paper} sx={{ overflowX: "auto", boxShadow: "none", border: "1px solid #BFBFBF", borderRadius: "8px" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#F5F5F5" }}>
              <TableRow>
                <TableCell><ReddyTypography variant="B1"><strong>Standard for U.S. NYSE Listed Companies</strong></ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B1"><strong>Our practice</strong></ReddyTypography></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell><ReddyTypography variant="B3">Listed companies must have a majority of “independent directors,” as defined by the NYSE.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We comply with this standard. Eight of our ten directors are “independent directors,” as defined by the NYSE as on March 31, 2021.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">The non-management directors of each listed company must meet at regularly scheduled executive sessions without management.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We comply with this standard. Our non-management directors meet periodically without management directors in scheduled executive sessions.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Listed companies must have a nominating/corporate governance committee composed entirely of independent directors. The nominating/corporate governance committee must have a written charter that is made available on the listed company’s website and that addresses the committee’s purpose and responsibilities, subject to the minimum purpose and responsibilities established by the NYSE, and an annual evaluation of the committee.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We have a Nomination, Governance and Compensation Committee composed entirely of independent directors that meets these requirements. The committee has a written charter that meets these requirements. We have evaluated the performance of the Nomination, Governance and Compensation Committee.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Listed companies must have a compensation committee composed entirely of independent directors. The compensation committee must have a written charter that is made available on the listed company’s website and that addresses the committee’s purpose and responsibilities, subject to the minimum purpose and responsibilities established by the NYSE, and an annual evaluation of the committee.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We have a Nomination, Governance and Compensation Committee composed entirely of independent directors that meets these requirements. The committee has a written charter that meets these requirements. We have evaluated the performance of our Nomination, Governance and Compensation Committee.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Listed companies must have an audit committee that satisfies the requirements of Rule 10A-3 under the Exchange Act.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">Our Audit Committee satisfies the requirements of Rule 10A-3 under the Exchange Act.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">The audit committee must have a minimum of three members all being independent directors. The audit committee must have a written charter that is made available on the listed company’s website and that addresses the committee’s purpose and responsibilities, subject to the minimum purpose and responsibilities established by the NYSE, and an annual evaluation of the committee.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We have an Audit Committee composed of four members, all being independent directors as on March 31, 2021. The committee has a written charter that meets these requirements. We have evaluated the performance of our Audit Committee.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Each listed company must have an internal audit function.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We have an internal audit function.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Shareholders must be given the opportunity to vote on all equity-compensation plans and material revisions there to, with limited exceptions.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We comply with this standard. Our Employee Stock Option Plans were approved by our shareholders.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Listed companies must adopt and disclose corporate governance guidelines.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We have not adopted corporate governance guidelines.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Listed foreign private issuers must disclose any significant ways in which their corporate governance practices differ from those followed by domestic companies under NYSE listing standards.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">This requirement is being addressed by way of this table.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">All listed companies, U.S. and foreign, must adopt and disclose a code of business conduct and ethics for directors, officers and employees that is made available on the listed company’s website and, and promptly disclose any waivers of the code for directors or executive officers.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We comply with this standard. More details on our Code of Business Conduct and Ethics are given under Item 16.B.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Each listed company CEO must certify to the NYSE each year that he or she is not aware of any violation by the company of NYSE corporate governance listing standards, qualifying the certification to the extent necessary.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">We do not have such a practice.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Each listed company CEO must promptly notify the NYSE in writing after any executive officer of the listed company becomes aware of any non-compliance with any applicable provisions of this Section 303A.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3">Under the SEBI’s Listing Regulations and the Indian Companies Act, 2013, our Audit Committee’s prior approval is required for all transactions with related parties or any subsequent modification of such transactions. These laws empower our Audit Committee to grant omnibus approval for our proposed related party transactions, subject to certain prescribed conditions. As a result, our Audit Committee reviews all transactions with related parties at the start of the year and on a quarterly basis. In addition, the Indian Companies Act, 2013 also requires us to seek prior approval of our Board or shareholders (as the case may be) for any material related party transaction, unless such transaction is (i) in the ordinary course of business and on an arms’ length basis, or (ii) with our wholly owned subsidiaries, whose financial statements are consolidated with us.</ReddyTypography></TableCell>
              </TableRow>

              <TableRow>
                <TableCell><ReddyTypography variant="B3">Each listed company’s audit committee, or another independent body of the board of directors, shall conduct a reasonable prior review and oversight of all related party transactions for potential conflicts of interest, and will prohibit such a transaction if it determines it to be inconsistent with the interests of the listed company and its shareholders.</ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3"></ReddyTypography>We filed our most recent annual written affirmation, in the form specified by the NYSE, on July 6, 2020. We filed the requisite interim written affirmation consequent to the appointment of Ms. Kalpana Morparia and cessation of Mr. Leo Puri as a member of our audit committee in the form specified by the NYSE, on February 9, 2021.</TableCell>
              </TableRow>

              <TableRow>
                <TableCell colSpan={2}><ReddyTypography variant="B3">Each listed company must submit an executed Written Affirmation annually to the NYSE. In addition, each listed company must submit an interim Written Affirmation each time that any of the following occurs:
                  <ul className="show-list-markers" style={{ paddingLeft: "30px", marginTop: "10px" }}>
                    <li>an audit committee member who was deemed independent is no longer independent;</li>
                    <li>a  member has been added to the audit committee;</li>
                    <li>the listed company or a member of its audit committee is eligible to rely on and is choosing to rely on a Securities Exchange Act Rule10A-3 (“Rule 10A-3”) exemption;</li>
                    <li>the listed company or a member of its audit committee is no longer eligible to rely on or is choosing to no longer rely on a previously applicable Rule 10A-3 exemption;</li>
                    <li>a member has been removed from the listed company’s audit committee resulting in the company no longer having a Rule 10A-3 compliant audit committee; or</li>
                    <li>the listed company determined that it no longer qualifies as a foreign private issuer and will be considered a domestic company under Section 303A.</li>
                    <li>The annual and interim Written Affirmations must be in the form specified by the NYSE.</li>
                  </ul>
                </ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B3"></ReddyTypography></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  )
}

export default Nyse