import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Typography,
} from "@mui/material";
import type React from "react";
import { useState } from "react";
import { faqs, MAX_WIDTH, Section } from "./common";

const FAQSection = () => {
  const [expanded, setExpanded] = useState<string | false>("panel1");

  const handleChange =
    (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <Section id="faq">
      <Container component="section" maxWidth={MAX_WIDTH}>
        <Box sx={{ mb: 4, textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold">
            Frequently Asked Questions
          </Typography>
          <Typography>
            Before you get started, here’s everything you might want to know.
          </Typography>
        </Box>

        {faqs.map((panel, index) => (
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
              <Typography>{panel.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{panel.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Section>
  );
};

export default FAQSection;
