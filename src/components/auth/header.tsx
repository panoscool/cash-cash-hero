import { Box, Typography } from "@mui/material";

interface HeaderProps {
  label: string;
}

export function Header({ label }: HeaderProps) {
  return (
    <Box textAlign="center" p={3}>
      <Typography component="h1" variant="h4">
        🔐 Cash Cash Hero
      </Typography>
      <Typography variant="body2">{label}</Typography>
    </Box>
  );
}
