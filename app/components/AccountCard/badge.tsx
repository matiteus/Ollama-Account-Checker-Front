import { Badge } from "@mui/material";

export default function AccountBadge({
  sessionLimited,
  weeklyLimited,
}: {
  sessionLimited: boolean;
  weeklyLimited: boolean;
}) {
  return (
    <Badge
      color={sessionLimited || weeklyLimited ? "error" : "success"}
      variant="dot"
      overlap="rectangular"
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    ></Badge>
  );
}
