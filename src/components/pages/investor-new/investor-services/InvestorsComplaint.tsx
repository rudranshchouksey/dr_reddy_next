import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, Typography, TableContainer, Table, TableBody, TableRow, TableCell, Paper, Link } from "@mui/material";

const InvestorGrievanceSection = () => {
  return (<>
    <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} alignItems={{ xs: "left", lg: "center" }} justifyContent="space-between" pb="60px">
      <ReddyTypography variant="H2">{"Investors Complaints / grievances"}</ReddyTypography>
    </Box>
    <Box sx={{ px: { sm: "auto", lg: "0" } }} className="main-wrp">
      <Typography variant="h6" fontWeight={600} gutterBottom>
        For any complaints or grievances Investors can contact at:
      </Typography>

      <TableContainer component={Paper} sx={{ boxShadow: "none", mb: 4 }}>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ padding: "20px 15px", verticalAlign: "top" }}>
                Registrar and Share Transfer Agent (RTA)
              </TableCell>
              <TableCell sx={{ padding: "20px 15px" }}>
                <Typography fontWeight={600}>Bigshare Services Private Limited</Typography>
                <Typography component="div">
                  <strong>Address:</strong>
                  <Box component="p" sx={{ mt: 0 }}>
                    Unit – Dr. Reddy’s Laboratories Limited <br />
                    306, Right Wing, 3rd Floor, Amrutha Ville, <br />
                    Opp. Yashoda Hospital, Somajiguda, Rajbhavan Road, <br />
                    Hyderabad, Telangana – 500 082, India <br />
                    Contact Person: Mr. Prabhakar S.D <br />
                    Tel.: +91-40-4014 4967/ 2337 0295/ 4014 4582 <br />
                    Email:{" "}
                    <Link href="mailto:bsshyd@bigshareonline.com">
                      bsshyd@bigshareonline.com
                    </Link> <br />
                    Website:{" "}
                    <Link href="https://www.bigshareonline.com/Index.aspx" target="_blank">
                      https://www.bigshareonline.com/Index.aspx
                    </Link>
                  </Box>
                </Typography>
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell sx={{ padding: "20px 15px", verticalAlign: "top" }}>
                Dr. Reddy’s Corporate Secretarial Department
              </TableCell>
              <TableCell sx={{ padding: "20px 15px" }}>
                <Typography component="div">
                  <strong>Address:</strong>
                  <Box component="p" sx={{ mt: 0 }}>
                    Dr. Reddy’s Laboratories Limited <br />
                    8-2-337, Road No.3 Banjara Hills <br />
                    Hyderabad, Telangana – 500034, India <br />
                    Tel.: +91-40-49002900 <br />
                    Email:{" "}
                    <Link href="mailto:shares@drreddys.com">
                      shares@drreddys.com
                    </Link>
                  </Box>
                </Typography>
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell sx={{ padding: "20px 15px", verticalAlign: "top" }}>
                Exchanges
              </TableCell>
              <TableCell sx={{ padding: "20px 15px" }}>
                In case the Complaint/ grievance stands unresolved / not resolved up to the satisfaction of Investor(s), may lodge a complaint with:
                <br /><br />
                <strong>NSE: </strong>
                <Link href="https://investorhelpline.nseindia.com/NICEPLUS/" target="_blank">
                  https://investorhelpline.nseindia.com/NICEPLUS/
                </Link>
                <br />
                <strong>BSE: </strong>
                <Link href="https://bsecrs.bseindia.com/ecomplaint/frmInvestorHome.aspx" target="_blank">
                  https://bsecrs.bseindia.com/ecomplaint/frmInvestorHome.aspx
                </Link>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Typography variant="h6" fontWeight={600} gutterBottom>
        Online Dispute Resolution Portal
      </Typography>

      <TableContainer component={Paper} sx={{ boxShadow: "none" }}>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ padding: "20px 15px", verticalAlign: "top" }}>SEBI</TableCell>
              <TableCell sx={{ padding: "20px 15px" }}>
                In case the Complaint/ grievance stands unresolved / not resolved up to the satisfaction of Investor(s), may lodge a complaint with:
                <br /><br />
                <strong>1. SEBI SCORES Portal: </strong>
                <Link href="https://scores.gov.in/scores/Welcome.html" target="_blank">
                  https://scores.gov.in/scores/Welcome.html
                </Link>
                <br />
                <strong>2. Online Dispute Resolution (Smart ODR) Platform: </strong>
                <Link href="https://smartodr.in/login" target="_blank">
                  https://smartodr.in/login
                </Link>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  </>);
};

export default InvestorGrievanceSection;
