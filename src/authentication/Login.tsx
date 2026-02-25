import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Container,
  Stack,
  Divider,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";

const LoginScreen = () => {
  const handleGoogleLogin = () => {
    window.location.href =
      "https://scheduling-events.onrender.com/auth/google";
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #fdfbfb 0%, #f0f4ff 40%, #f9f9ff 100%)",
      }}
    >
      <Container maxWidth="sm">
        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            backgroundColor: "#ffffff",
            border: "1px solid #f0f0f5",
            boxShadow: "0 10px 40px rgba(0,0,0,0.04)",
          }}
        >
          <CardContent sx={{ p: 6 }}>
            <Stack spacing={3} textAlign="center">
              <Typography
                variant="h4"
                fontWeight={600}
                sx={{ color: "#1a1a1a" }}
              >
                Welcome Back
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: "#6b7280" }}
              >
                Sign in to continue to your AI Scheduler
              </Typography>

              <Divider sx={{ my: 2, opacity: 0.6 }} />

              <Button
                variant="outlined"
                startIcon={<GoogleIcon />}
                fullWidth
                size="large"
                onClick={handleGoogleLogin}
                sx={{
                  textTransform: "none",
                  borderRadius: 3,
                  py: 1.4,
                  fontSize: "15px",
                  fontWeight: 500,
                  borderColor: "#e5e7eb",
                  color: "#374151",
                  backgroundColor: "#fafafa",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    backgroundColor: "#f3f4f6",
                    borderColor: "#d1d5db",
                  },
                }}
              >
                Continue with Google
              </Button>

              <Typography
                variant="caption"
                sx={{ color: "#9ca3af", mt: 2 }}
              >
                Secure authentication via Google OAuth
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginScreen;