import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
} from "@mui/material";

const Navbar = () => {
  const handleLogout = () => {
    console.log("Logout clicked");
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #f0f0f5",
      }}>
      <Toolbar
        disableGutters
        sx={{
          minHeight: "56px !important",
          px: 3,
          display: "flex",
          justifyContent: "space-between",
        }}>
        <Typography
          sx={{
            fontSize: 18,
            fontWeight: 700,
            background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
          AI Scheduler
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Button
            sx={{
              textTransform: "none",
              fontSize: 14,
              color: "#6b7280",
              "&:hover": { backgroundColor: "#f3f4f6" },
            }}>
            Calendar
          </Button>

          <Button
            sx={{
              textTransform: "none",
              fontSize: 14,
              color: "#6b7280",
              "&:hover": { backgroundColor: "#f3f4f6" },
            }}>
            Dashboard
          </Button>

          <Avatar
            sx={{
              width: 32,
              height: 32,
              backgroundColor: "#e5e7eb",
              color: "#374151",
              fontSize: 13,
            }}>
            HK
          </Avatar>

          <Button
            onClick={handleLogout}
            size="small"
            sx={{
              textTransform: "none",
              fontSize: 13,
              borderRadius: 2,
              px: 1.5,
              backgroundColor: "#f9fafb",
              border: "1px solid #e5e7eb",
              color: "#374151",
              "&:hover": { backgroundColor: "#f3f4f6" },
            }}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
