import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
import dayjs from "dayjs";
import type { TSettlementExtended } from "@/lib/types/settlements";
import { areMembersSettled } from "@/lib/utils/settlement";

export function FeedbackIcon({
  settlement,
}: {
  settlement: TSettlementExtended;
}) {
  const isSameMonth = dayjs(settlement.period).isSame(dayjs(), "month");
  const isSettled = areMembersSettled(settlement.members);

  if (isSameMonth) {
    return <AccessTimeIcon color="primary" />;
  }
  if (isSettled) {
    return <CheckCircleOutlineRoundedIcon color="success" />;
  }

  return <HighlightOffRoundedIcon color="error" />;
}
