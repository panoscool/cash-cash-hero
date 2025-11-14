import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import { cloneElement } from "react";
import { features, MAX_WIDTH, Section } from "./common";

export const FeaturesSection = () => {
  return (
    <Section id="features">
      <Container
        component="section"
        maxWidth={MAX_WIDTH}
        sx={{ textAlign: "center" }}
      >
        <Chip color="primary" label="Features" sx={{ mb: 2 }} />
        <Typography variant="h4" fontWeight="bold">
          Everything you need to manage your finances
        </Typography>
        <Typography>
          Designed for the everyday hustler—track your money, split costs, and
          plan ahead while staying in control.
        </Typography>

        <Grid container spacing={4} sx={{ mt: 8 }}>
          {features.map((feature, index) => (
            <Grid key={`${index}-${feature.title}`} size={{ xs: 12, md: 4 }}>
              <Card sx={{ height: "100%", width: "100%" }}>
                <CardContent sx={{ textAlign: "left" }}>
                  <Box sx={{ mb: 2 }}>
                    {cloneElement(feature.icon, {
                      fontSize: "large",
                      color: "primary",
                    })}
                  </Box>
                  <Typography gutterBottom variant="h6" component="h3">
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Section>
  );
};
