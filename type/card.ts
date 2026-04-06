export interface AccountCardProps {
  id: string;
  email: string;
  sessionLimited: boolean;
  weeklyLimited: boolean;
  timeTillUnlockSession: string | null;
  timeTillUnlockWeek: string | null;
  onSessionLimit?: (id: string) => void;
  onWeeklyLimit?: (id: string) => void;
  onUpdateUnlockTime?: (
    id: string,
    type: "session" | "weekly",
    time: string | null,
  ) => void;
  onUpdateEmail?: (id: string, email: string) => void;
  onDelete?: (id: string) => void;
}
