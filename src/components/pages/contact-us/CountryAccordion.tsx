import React from "react";
import { Box, Grid, Snackbar, Stack } from "@mui/material";
import Typography from "@mui/material/Typography";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import Link from "next/link";
import CustomAccordion from "@/components/common/Accordion/Accordion";
import CustomPagination from "@/components/common/Button/Pagination";
import { Country, Location } from "./country-tab";
import { getAccessKeyFromCountry } from "@/utils/getFileType";

type CountryOfficeDataTypes = {
  currentPage: number;
  totalPages: number;
  paginatedCountries: Country[];
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

const CountryAccordion = ({
  currentPage,
  totalPages,
  paginatedCountries,
  setPage,
}: CountryOfficeDataTypes) => {
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);

  const handleCopy = (location: Location) => {
    const textToCopy = `
            ${location.office_type}
            ${location.office_name}
            ${location.address}
            ${location.phone}
        `.trim();

    // Modern clipboard API (most browsers)
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      navigator.clipboard
        .writeText(textToCopy)
        .then(() => setSnackbarOpen(true))
        .catch((err) => {
          console.error("Clipboard write failed: ", err);
          fallbackCopy(textToCopy); // Fallback
        });
    } else {
      fallbackCopy(textToCopy); // Fallback for older browsers
    }
  };

  // Fallback for older browsers (e.g., Safari, Internet Explorer)
  const fallbackCopy = (text: string) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;

    // Prevent scrolling to bottom
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    try {
      const successful = document.execCommand("copy");
      if (successful) setSnackbarOpen(true);
      else console.warn("Fallback: Copy command was unsuccessful");
    } catch (err) {
      console.error("Fallback: Copy failed", err);
    }

    document.body.removeChild(textarea);
  };

  if (!paginatedCountries || paginatedCountries.length === 0) {
    return (
      <Box className="no-result" display="flex" justifyContent="center" mt={2}>
        <Typography variant="body1" color="textSecondary">
          No records found.
        </Typography>
      </Box>
    );
  }

  return (<>
    <Snackbar
      open={snackbarOpen}
      autoHideDuration={2000}
      onClose={() => setSnackbarOpen(false)}
      message="Copied to clipboard!"
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    />

    {Array.isArray(paginatedCountries) && paginatedCountries?.map((country, index: number) => {
      return (
        <CustomAccordion
          key={index}
          keyIndex={index}
          accordionKey={getAccessKeyFromCountry(country?.name)}
          className={`india-office ${getAccessKeyFromCountry(country?.name)}`}
          accordionTitle={
            <Typography component="span">{country.name}</Typography>
          }
          accordionBody={
            <Grid container spacing={2}>
              {country?.locations?.map((location, locIndex) => (
                <Grid key={locIndex} size={{ lg: 4, xs: 12 }}>
                  <Box className="india-office-location">
                    <Box className="india-corporate-office">
                      {location.office_type && (
                        <Typography className="para-4 text-secondary">
                          {location.office_type}
                        </Typography>
                      )}
                      <ContentCopyIcon
                        style={{ cursor: "pointer" }}
                        onClick={() => handleCopy(location)}
                      />
                    </Box>

                    {location.office_name && (
                      <Typography className="para-1 text-global">
                        {location.office_name}
                      </Typography>
                    )}

                    {location.address && (
                      <Typography variant="h4" className="para-3 text-gray">
                        {location.address}
                      </Typography>
                    )}

                    {location.phone && (
                      <Link
                        className="para-3 text-primary font-weight-700"
                        href={`tel:${location.phone}`}
                      >
                        <CallOutlinedIcon /> {location.phone}
                      </Link>
                    )}
                  </Box>
                </Grid>

              ))}
            </Grid>
          }
        />
      );
    })}

    {((paginatedCountries?.length > 0) && totalPages > 1) ? (
      <Box className="pagination-card">
        <Stack spacing={2}>
          <CustomPagination
            page={currentPage as number}
            count={totalPages}
            boundaryCount={2}
            onChange={(event, value) => setPage(value)}
          />
        </Stack>
      </Box>
    ) : null}
  </>);
};

export default CountryAccordion;
