import { Box, Typography } from "@mui/material";

export function GroupIntro() {
  return (
    <Box>
      <Typography gutterBottom variant="h6" fontWeight="bold">
        Groups
      </Typography>

      <Typography variant="body2">
        A group allows for organizing and managing expenses and income. It can be either personal,
        serving as a way to group individual{" "}
        <Typography component="span" color="error">
          expenses
        </Typography>{" "}
        or{" "}
        <Typography component="span" color="primary">
          incomes
        </Typography>
        , or shared, consisting of multiple members who manage expenses collectively.
      </Typography>
    </Box>
  );
}
