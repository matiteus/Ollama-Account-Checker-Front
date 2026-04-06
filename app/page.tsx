"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  TextField,
  Button,
  Container,
  CircularProgress,
} from "@mui/material";
import Account from "../type/Account";
import AccountCard from "./components/AccountCard/card";
import { useAuth } from "./components/AuthContext";

export default function Home() {
  const { user, token, loading: authLoading } = useAuth();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [email, setEmail] = useState("");
  const router = useRouter();

  const API = process.env.NEXT_PUBLIC_API;

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  async function loadAccounts() {
    if (!token) return;
    const res = await fetch(`${API}/accounts`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    setAccounts(data);
  }

  useEffect(() => {
    if (user && token) {
      loadAccounts();
    }
  }, [user, token]);

  async function addAccount() {
    if (!email || !token) return;

    await fetch(`${API}/accounts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ email }),
    });

    setEmail("");
    loadAccounts();
  }

  async function setLimit(id: string, type: "session" | "weekly") {
    if (!token) return;
    await fetch(`${API}/accounts/${id}/limit?limit_type=${type}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    loadAccounts();
  }

  async function updateUnlockTime(
    id: string,
    type: "session" | "weekly",
    time: string | null,
  ) {
    if (!token) return;
    const body: Record<string, string | null> = {};

    if (type === "session") {
      body.time_till_unlock_session = time;
    } else {
      body.time_till_unlock_week = time;
    }

    await fetch(`${API}/accounts/${id}/unlock-time`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    loadAccounts();
  }

  async function updateEmail(id: string, email: string) {
    if (!token) return;
    await fetch(`${API}/accounts/${id}/email`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ email }),
    });

    loadAccounts();
  }

  async function deleteAccount(id: string) {
    if (!token) return;
    await fetch(`${API}/accounts/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    loadAccounts();
  }

  async function checkLimits() {
    if (!token) return;
    await fetch(`${API}/accounts/check`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    loadAccounts();
  }

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Don't render if not authenticated
  if (!user) {
    return null;
  }

  return (
    <Container id="home-container" maxWidth="md" sx={{ padding: 4 }}>
      <Typography id="page-title" variant="h4" gutterBottom>
        Account Manager
      </Typography>

      {/* Add account */}
      <Box
        id="add-account-box"
        sx={{ display: "flex", gap: 1, marginBottom: 2 }}
      >
        <TextField
          id="email-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          size="small"
          fullWidth
        />
        <Button
          id="add-account-button"
          variant="contained"
          onClick={addAccount}
        >
          Add
        </Button>
      </Box>

      <Button
        id="check-limits-button"
        variant="outlined"
        onClick={checkLimits}
        sx={{ marginBottom: 3 }}
      >
        Check Limits
      </Button>

      <Box id="accounts-list">
        {accounts.map((acc) => (
          <AccountCard
            key={acc.id}
            id={acc.id}
            email={acc.email}
            sessionLimited={acc.session_limited}
            weeklyLimited={acc.weekly_limited}
            timeTillUnlockSession={acc.time_till_unlock_session}
            timeTillUnlockWeek={acc.time_till_unlock_week}
            onSessionLimit={(id) => setLimit(id, "session")}
            onWeeklyLimit={(id) => setLimit(id, "weekly")}
            onUpdateUnlockTime={updateUnlockTime}
            onUpdateEmail={updateEmail}
            onDelete={deleteAccount}
          />
        ))}
      </Box>
    </Container>
  );
}
