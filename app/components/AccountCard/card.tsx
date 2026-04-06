"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  Button,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Badge,
} from "@mui/material";

import { AccountCardProps } from "../../../type/card";

function formatTimeRemaining(isoString: string | null): string {
  if (!isoString) return "Not set";

  // Ensure the string is interpreted as UTC by appending 'Z' if missing
  const utcString = isoString.endsWith("Z") ? isoString : isoString + "Z";
  const targetDate = new Date(utcString);
  const now = new Date();
  const diffMs = targetDate.getTime() - now.getTime();

  if (diffMs <= 0) return "Expired";

  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 0) {
    return `${diffDays}d ${diffHours % 24}h remaining`;
  }
  if (diffHours > 0) {
    return `${diffHours}h ${diffMins % 60}m remaining`;
  }
  return `${diffMins}m remaining`;
}

function getHoursFromIso(isoString: string | null): number {
  if (!isoString) return 0;
  // Ensure the string is interpreted as UTC by appending 'Z' if missing
  const utcString = isoString.endsWith("Z") ? isoString : isoString + "Z";
  const targetDate = new Date(utcString);
  const now = new Date();
  const diffMs = targetDate.getTime() - now.getTime();
  if (diffMs <= 0) return 0;
  return Math.max(0, diffMs / 3600000);
}

function getDaysFromIso(isoString: string | null): number {
  if (!isoString) return 0;
  // Ensure the string is interpreted as UTC by appending 'Z' if missing
  const utcString = isoString.endsWith("Z") ? isoString : isoString + "Z";
  const targetDate = new Date(utcString);
  const now = new Date();
  const diffMs = targetDate.getTime() - now.getTime();
  if (diffMs <= 0) return 0;
  return Math.max(0, diffMs / 86400000);
}

export default function AccountCard({
  id,
  email,
  sessionLimited,
  weeklyLimited,
  timeTillUnlockSession,
  timeTillUnlockWeek,
  onSessionLimit,
  onWeeklyLimit,
  onUpdateUnlockTime,
  onUpdateEmail,
  onDelete,
}: AccountCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [sessionHours, setSessionHours] = useState<number | string>(
    getHoursFromIso(timeTillUnlockSession),
  );
  const [weeklyDays, setWeeklyDays] = useState<number | string>(
    getDaysFromIso(timeTillUnlockWeek),
  );
  const [editedEmail, setEditedEmail] = useState(email);

  const handleSaveSession = () => {
    const hours = Number(sessionHours);
    if (hours > 0) {
      const unlockTime = new Date();
      unlockTime.setTime(unlockTime.getTime() + hours * 3600000);
      onUpdateUnlockTime?.(id, "session", unlockTime.toISOString());
    }
  };

  const handleSaveWeekly = () => {
    const days = Number(weeklyDays);
    if (days > 0) {
      const unlockTime = new Date();
      unlockTime.setTime(unlockTime.getTime() + days * 86400000);
      onUpdateUnlockTime?.(id, "weekly", unlockTime.toISOString());
    }
  };

  const handleClearSession = () => {
    setSessionHours(0);
    onUpdateUnlockTime?.(id, "session", null);
  };

  const handleClearWeekly = () => {
    setWeeklyDays(0);
    onUpdateUnlockTime?.(id, "weekly", null);
  };

  const handleOpenModal = () => {
    setEditedEmail(email);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleSaveEmail = () => {
    if (editedEmail.trim() && editedEmail !== email) {
      onUpdateEmail?.(id, editedEmail.trim());
    }
  };

  return (
    <>
      <Badge
        color={sessionLimited || weeklyLimited ? "error" : "success"}
        variant="dot"
        overlap="rectangular"
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Card
          id={`account-card-${id}`}
          onClick={handleOpenModal}
          sx={{
            minWidth: 150,
            maxWidth: 150,
            height: 80,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "transform 0.2s, box-shadow 0.2s",
            "&:hover": {
              transform: "scale(1.02)",
              boxShadow: 3,
            },
            padding: 1.5,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              wordBreak: "break-word",
              width: "100%",
            }}
          >
            {email}
          </Typography>
        </Card>
      </Badge>

      <Dialog
        open={modalOpen}
        onClose={handleCloseModal}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{email}</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              display: "flex",
              gap: 1,
              marginBottom: 2,
              mt: 1,
              flexWrap: "wrap",
            }}
          >
            <Chip
              label={sessionLimited ? "Session Limited" : "Session OK"}
              color={sessionLimited ? "error" : "success"}
              size="small"
            />
            <Chip
              label={weeklyLimited ? "Weekly Limited" : "Weekly OK"}
              color={weeklyLimited ? "error" : "success"}
              size="small"
            />
          </Box>

          <Box
            sx={{ display: "flex", gap: 2, marginBottom: 2, flexWrap: "wrap" }}
          >
            <Typography variant="body2" color="text.secondary">
              Session: {formatTimeRemaining(timeTillUnlockSession)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Weekly: {formatTimeRemaining(timeTillUnlockWeek)}
            </Typography>
          </Box>

          <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid #eee" }}>
            <Typography variant="subtitle2" gutterBottom>
              Edit Email
            </Typography>
            <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 2 }}>
              <TextField
                label="Email"
                type="email"
                value={editedEmail}
                onChange={(e) => setEditedEmail(e.target.value)}
                size="small"
                sx={{ flex: 1 }}
              />
              <Button
                size="small"
                variant="contained"
                onClick={handleSaveEmail}
                disabled={editedEmail === email || !editedEmail.trim()}
              >
                Save
              </Button>
            </Box>
          </Box>

          <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid #eee" }}>
            <Typography variant="subtitle2" gutterBottom>
              Edit Unlock Times
            </Typography>

            <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 2 }}>
              <TextField
                label="Session (hours)"
                type="number"
                value={sessionHours}
                onChange={(e) => setSessionHours(e.target.value)}
                size="small"
                inputProps={{ min: 0, step: "any" }}
                sx={{ width: 130 }}
              />
              <Button
                size="small"
                variant="contained"
                onClick={handleSaveSession}
              >
                Save
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={handleClearSession}
              >
                Clear
              </Button>
            </Box>

            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <TextField
                label="Weekly (days)"
                type="number"
                value={weeklyDays}
                onChange={(e) => setWeeklyDays(e.target.value)}
                size="small"
                inputProps={{ min: 0, step: "any" }}
                sx={{ width: 130 }}
              />
              <Button
                size="small"
                variant="contained"
                onClick={handleSaveWeekly}
              >
                Save
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={handleClearWeekly}
              >
                Clear
              </Button>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button
            size="small"
            variant="outlined"
            color={sessionLimited ? "success" : "primary"}
            onClick={() => {
              onSessionLimit?.(id);
            }}
          >
            {sessionLimited ? "Clear Session Limit" : "Mark Session Limited"}
          </Button>
          <Button
            size="small"
            variant="outlined"
            color={weeklyLimited ? "success" : "primary"}
            onClick={() => {
              onWeeklyLimit?.(id);
            }}
          >
            {weeklyLimited ? "Clear Weekly Limit" : "Mark Weekly Limited"}
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={() => {
              onDelete?.(id);
              handleCloseModal();
            }}
          >
            Delete
          </Button>
          <Button onClick={handleCloseModal} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
