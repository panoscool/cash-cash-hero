import { TSettlement } from "@/lib/types/settlements";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
import dayjs from "dayjs";

export function FeedbackIcon({ settlement }: { settlement: TSettlement }) {
  const isSameMonth = dayjs(settlement.period).isSame(dayjs(), "month");
  const isSettled = settlement.members.every((member) => member.settled);

  if (isSameMonth) {
    return <AccessTimeIcon color="primary" />;
  }
  if (isSettled) {
    return <CheckCircleOutlineRoundedIcon color="success" />;
  }

  return <HighlightOffRoundedIcon color="error" />;
}
