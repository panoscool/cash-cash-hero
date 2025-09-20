import { useQS } from "@/hooks/use-qs";
import { Alert } from "@mui/material";
import { useSearchParams } from "next/navigation";

export const OAuthErrorAlert = () => {
  const { url } = useQS();
  const searchParams = useSearchParams();
  const OAuthError = searchParams.get("OAuthError");

  if (!OAuthError) return null;

  return (
    <Alert
      severity="error"
      sx={{ mb: 4 }}
      onClose={() => {
        url.replace({ OAuthError: undefined });
      }}
    >
      {OAuthError}
    </Alert>
  );
};
