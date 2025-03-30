import { Box, Typography } from "@mui/material";

export function CategoryIntro() {
  return (
    <Box>
      <Typography gutterBottom variant="h6" fontWeight="bold">
        Categories
      </Typography>
      <Typography variant="body2">
        These categories are used for classifying{" "}
        <Typography component="span" color="primary">
          incomes
        </Typography>{" "}
        and{" "}
        <Typography component="span" color="error">
          expenses
        </Typography>
        , facilitating grouping, and enabling detailed statistical analysis.
      </Typography>
    </Box>
  );
}
