import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Box, Card, CardContent, TextField, Button,
  Typography, Alert, CircularProgress,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    setError("");
    if (!loginData.email || !loginData.password) return setError("Email & Password required!");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.data));
        navigate("/dashboard");
      } else {
        setError(data.error || data.message || "Login failed");
      }
    } catch {
      setError("Server not reachable. Check if backend is running.");
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 420 }}>

        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              width: 64, height: 64,
              bgcolor: "primary.main",
              borderRadius: 3,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <LockOutlinedIcon sx={{ color: "white", fontSize: 32 }} />
          </Box>
          <Typography
  variant="h5"
  fontWeight={700}
  sx={{ color: "#fff" }}
>
  Welcome Back
</Typography>

<Typography
  variant="body2"
  sx={{ color: "#cbd5e1", mt: 0.5 }}
>
  Login to your account
</Typography>
        </Box>

        <Card sx={{ bgcolor: "#1e293b", border: "1px solid #334155", borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TextField
              label="Email"
              type="email"
              fullWidth
              value={loginData.email}
              onChange={e => setLoginData({ ...loginData, email: e.target.value })}
              sx={{
                mb: 2,
                input: { color: "white" }, // 👈 text color fix
                "& .MuiInputLabel-root": { color: "#94a3b8" }, // label color
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                  "&:hover fieldset": { borderColor: "#6366f1" },
                  "&.Mui-focused fieldset": { borderColor: "#6366f1" },
                },
              }}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              value={loginData.password}
              onChange={e => setLoginData({ ...loginData, password: e.target.value })}
              sx={{
                mb: 3,
                input: { color: "white" },
                "& .MuiInputLabel-root": { color: "#94a3b8" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                  "&:hover fieldset": { borderColor: "#6366f1" },
                  "&.Mui-focused fieldset": { borderColor: "#6366f1" },
                },
              }}
            />

            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleLogin}
              disabled={loading}
              sx={{ borderRadius: 2, py: 1.5, fontWeight: 600 }}
            >
              {loading ? <CircularProgress size={22} color="inherit" /> : "Login →"}
            </Button>

            <Typography
              variant="body2"
              color="grey.400"
              sx={{ textAlign: "center", mt: 2 }}
            >
              Don&apos;t have an account?{" "}
              <Link to="/register" style={{ color: "#6366f1", textDecoration: "none" }}>
                Register
              </Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

