import { useQs } from "@/hooks/use-qs";
import { Alert } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";

export const OAuthErrorAlert = () => {
  const router = useRouter();
  const { qs } = useQs();
  const searchParams = useSearchParams();
  const OAuthError = searchParams.get("OAuthError");

  if (!OAuthError) return null;

  return (
    <Alert
      severity="error"
      sx={{ mb: 4 }}
      onClose={() => {
        router.replace(qs({ OAuthError: undefined }));
      }}
    >
      {OAuthError}
    </Alert>
  );
};
