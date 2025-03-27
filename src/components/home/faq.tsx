import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Container,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { styled } from "@mui/material/styles";
import { faq, MAX_WIDTH, SECTION_PADDING_Y } from "./common";

const Section = styled("section")(({ theme }) => ({
  paddingBlock: theme.spacing(SECTION_PADDING_Y),

  [theme.breakpoints.up("md")]: {
    paddingBlock: theme.spacing(SECTION_PADDING_Y * 2),
  },
}));

const FAQ = () => {
  const [expanded, setExpanded] = useState<string | false>("panel1");

  const handleChange = (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Section>
      <Container component="section" maxWidth={MAX_WIDTH}>
        <Box sx={{ mb: 4, textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold">
            Frequently Asked Questions
          </Typography>
          <Typography>
            Common questions about how the app works and what makes it different.
          </Typography>
        </Box>

        {faq.map((panel, index) => (
          <Accordion
            key={`panel${index + 1}`}
            expanded={expanded === `panel${index + 1}`}
            onChange={handleChange(`panel${index + 1}`)}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`panel${index + 1}a-content`}
              id={`panel${index + 1}a-header`}
            >
              <Typography>{panel.title}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{panel.content}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Section>
  );
};

export default FAQ;
