import React from "react";
import { Box } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";

const BoardsCommittees = () => {
  return (
    <Box className="main-wrp" sx={{ px: { sm: 'intial', lg: "0" } }}>
      <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} alignItems={{ xs: "left", lg: "center" }} justifyContent="space-between" pb="60px">
        <ReddyTypography variant="H2">{"Committees of the Board"}</ReddyTypography>
      </Box>
      <br />
      <ReddyTypography variant="B2">Committees appointed by the Board focus on specific areas and take informed decisions within the framework of delegated authority, and make specific recommendations to the Board on matters in their areas or purview. All decisions and recommendations of the committees are placed before the Board for information or for approval.</ReddyTypography>
      <br />
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>COMPOSITION OF BOARD & BOARD COMMITTEES OF DR. REDDY’S</ReddyTypography>
        <ReddyTypography variant="B1" fontWeight={700}>Board of Directors of Dr. Reddy’s</ReddyTypography>
        <ReddyTypography variant="B2">Ms. Shikha Sharma</ReddyTypography>
        <ReddyTypography variant="B2">Dr. K P Krishnan</ReddyTypography>
        <ReddyTypography variant="B2">Ms. Penny Wan</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Arun M. Kumar</ReddyTypography>
        <ReddyTypography variant="B2">Dr. Claudio Albrecht</ReddyTypography>
        <ReddyTypography variant="B2">Dr. Alpna Seth</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Sanjiv Mehta</ReddyTypography>
      </Box>
      <br />
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>BOARD COMMITTEES</ReddyTypography>
        <ReddyTypography variant="B2">We have seven Board-level Committees, namely:</ReddyTypography>
        <ReddyTypography variant="B2">Sustainability and Corporate Social Responsibility Committee</ReddyTypography>
        <ReddyTypography variant="B2">Audit Committee</ReddyTypography>
        <ReddyTypography variant="B2">Nomination, Governance & Compensation Committee</ReddyTypography>
        <ReddyTypography variant="B2">Risk Management Committee</ReddyTypography>
        <ReddyTypography variant="B2">Science, Technology and Operations Committee</ReddyTypography>
        <ReddyTypography variant="B2">Stakeholders’ Relationship Committee</ReddyTypography>
        <ReddyTypography variant="B2">Banking, Authorisations and Allotment Committee</ReddyTypography>
      </Box>
      <br />
      <Box>
        <ReddyTypography variant="B2">The members of the Committees of Board are as under:</ReddyTypography>
        <ReddyTypography variant="B1" fontWeight={700}>Sustainability and Corporate Social Responsibility Committee</ReddyTypography>
        <ReddyTypography variant="B2">Dr. K P Krishnan (Chairman)</ReddyTypography>
        <ReddyTypography variant="B2">Mr. G V Prasad</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Satish Reddy</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Sanjiv Mehta</ReddyTypography>
      </Box>
      <br />
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>Audit Committee</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Arun M Kumar (Chairman)</ReddyTypography>
        <ReddyTypography variant="B2">Ms. Penny Wan</ReddyTypography>
        <ReddyTypography variant="B2">Ms. Shikha Sharma</ReddyTypography>
        <ReddyTypography variant="B2">Dr. K P Krishnan</ReddyTypography>
      </Box>
      <br />
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>Nomination, Governance & Compensation Committee</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Sanjiv Mehta (Chairman)</ReddyTypography>
        <ReddyTypography variant="B2">Dr. K P Krishnan</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Arun M Kumar</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Leo Puri</ReddyTypography>
      </Box>
      <br />
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>Risk Management Committee</ReddyTypography>
        <ReddyTypography variant="B2">Ms. Shikha Sharma (Chairperson)</ReddyTypography>
        <ReddyTypography variant="B2">Ms. Penny Wan</ReddyTypography>
        <ReddyTypography variant="B2">Dr. Claudio Albrecht</ReddyTypography>
        <ReddyTypography variant="B2">Dr. Alpna Seth</ReddyTypography>
      </Box>
      <br />
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>Science, Technology And Operations Committee</ReddyTypography>
        <ReddyTypography variant="B2">Dr. Claudio Albrecht (Chairman)</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Leo Puri</ReddyTypography>
        <ReddyTypography variant="B2">Dr. Alpna Seth</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Sanjiv Mehta</ReddyTypography>
      </Box>
      <br />
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>Stakeholders’ Relationship Committee</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Leo Puri (Chairman)</ReddyTypography>
        <ReddyTypography variant="B2">Mr. G V Prasad</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Satish Reddy</ReddyTypography>
      </Box>
      <br />
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>Banking, Authorisations and Allotment Committee</ReddyTypography>
        <ReddyTypography variant="B2">Mr. Satish Reddy (Chairman)</ReddyTypography>
        <ReddyTypography variant="B2">Mr. G V Prasad</ReddyTypography>
      </Box>
      <br />
      <Box display='flex' flexDirection='column'>
        <ReddyTypography variant="B2">Please click on the links below to view the charters of our various board committees:</ReddyTypography>
        <a style={{ margin: "8px 0px" }} href="https://www.drreddys.com/cms/cms/sites/default/files/static/audit-committee-charter.pdf"> Charter of the Audit Committee</a>
        <a style={{ margin: "8px 0px" }} href="https://www.drreddys.com/cms/cms/sites/default/files/static/ngc-committee-charter.pdf">  Charter of the Nomination, Governance & Compensation Committee</a>
        <a style={{ margin: "8px 0px" }} href="https://www.drreddys.com/cms/cms/sites/default/files/static/RMC%20Committee%20Charter.pdf"> Charter of the Risk Management Committee</a>
        <a style={{ margin: "8px 0px" }} href="https://www.drreddys.com/cms/cms/sites/default/files/static/sto-committee-charter.pdf"> Charter of the Science, Technology and Operations Committee</a>
        <a style={{ margin: "8px 0px" }} href="https://www.drreddys.com/cms/cms/sites/default/files/static/src-committee-charter.pdf"> Charter of the Stakeholders’ Relationship Committee</a>
        <a style={{ margin: "8px 0px" }} href="https://www.drreddys.com/cms/cms/sites/default/files/static/SCSR-Committee-Charter-19052022.pdf"> Charter of the Sustainability and Corporate Social Responsibility Committee</a>
      </Box>
    </Box>
  )
}

export default BoardsCommittees;