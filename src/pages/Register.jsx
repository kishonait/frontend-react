import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Box, Card, CardContent, TextField, Button,
  Typography, Alert, CircularProgress, MenuItem,
} from "@mui/material";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registerData, setRegisterData] = useState({
    name: "", email: "", password: "", role: "USER",
  });

  const handleRegister = async () => {
    setError("");
    if (!registerData.name || !registerData.email || !registerData.password)
      return setError("All fields required!");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });
      const data = await res.json();
      if (data.message === "User registered successfully") {
        navigate("/");
      } else {
        setError(data.error || data.message || "Registration failed");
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
            <PersonAddOutlinedIcon sx={{ color: "white", fontSize: 32 }} />
          </Box>
          <Typography
  variant="h5"
  fontWeight={700}
  sx={{ color: "#fff" }}
>
  Create Account
</Typography>

<Typography
  variant="body2"
  sx={{ color: "#cbd5e1", mt: 0.5 }}
>
  Register your account
</Typography>
        </Box>

        <Card sx={{ bgcolor: "#1e293b", border: "1px solid #334155", borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TextField
              label="Name"
              fullWidth
              value={registerData.name}
              onChange={e => setRegisterData({ ...registerData, name: e.target.value })}
              sx={{
                mb: 2,
                input: { color: "white" },
                "& .MuiInputLabel-root": { color: "#94a3b8" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                  "&:hover fieldset": { borderColor: "#6366f1" },
                  "&.Mui-focused fieldset": { borderColor: "#6366f1" },
                },
              }}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              value={registerData.email}
              onChange={e => setRegisterData({ ...registerData, email: e.target.value })}
              sx={{
                mb: 2,
                input: { color: "white" },
                "& .MuiInputLabel-root": { color: "#94a3b8" },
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
              value={registerData.password}
              onChange={e => setRegisterData({ ...registerData, password: e.target.value })}
              sx={{
                mb: 2,
                input: { color: "white" },
                "& .MuiInputLabel-root": { color: "#94a3b8" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                  "&:hover fieldset": { borderColor: "#6366f1" },
                  "&.Mui-focused fieldset": { borderColor: "#6366f1" },
                },
              }}
            />

            <TextField
              label="Role"
              select
              fullWidth
              value={registerData.role}
              onChange={e => setRegisterData({ ...registerData, role: e.target.value })}
              sx={{
                mb: 3,
                "& .MuiSelect-select": { color: "white" },
                "& .MuiInputLabel-root": { color: "#94a3b8" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                  "&:hover fieldset": { borderColor: "#6366f1" },
                  "&.Mui-focused fieldset": { borderColor: "#6366f1" },
                },
              }}
            >
              <MenuItem value="USER">User</MenuItem>
              <MenuItem value="ADMIN">Admin</MenuItem>
            </TextField>

            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleRegister}
              disabled={loading}
              sx={{ borderRadius: 2, py: 1.5, fontWeight: 600 }}
            >
              {loading ? <CircularProgress size={22} color="inherit" /> : "Register →"}
            </Button>

            <Typography variant="body2" color="grey.400" textAlign="center" mt={2}>
              Already have an account?{" "}
              <Link to="/" style={{ color: "#6366f1", textDecoration: "none" }}>
                Login
              </Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}