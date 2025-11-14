import { MarkEmailReadOutlined } from "@mui/icons-material";
import { Box, Button, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Link from "next/link";

const ContentBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  gap: theme.spacing(1),
  paddingTop: theme.spacing(4),
}));

export const EmailSentMessage = () => {
  return (
    <ContentBox>
      <MarkEmailReadOutlined sx={{ fontSize: 64 }} />
      <Box mb={3}>
        <Typography variant="h5" fontWeight="bold" mb={1}>
          Email Sent!
        </Typography>
        <Typography mb={2}>
          We&apos;ve sent a confirmation email to your inbox.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Please check your email and follow the instructions to complete the
          process. If you don&apos;t see the email, please check your spam
          folder.
        </Typography>
      </Box>

      <Button fullWidth variant="outlined" component={Link} href="/">
        Return to Home
      </Button>
    </ContentBox>
  );
};
