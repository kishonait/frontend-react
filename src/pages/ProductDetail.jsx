import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductById,
  deleteProduct,
  clearMessages,
} from "../store/slices/productSlice";

import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  Alert,
  CircularProgress,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    selected: product,
    loading,
    error,
  } = useSelector((state) => state.products);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const isAdmin = user?.role === "ADMIN";

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    dispatch(fetchProductById(id));
  }, [id, dispatch, navigate, token]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearMessages());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Delete this product?"
    );

    if (!confirmDelete) return;

    await dispatch(deleteProduct(id));

    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#0f172a",
      }}
    >
      {/* Header */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "#1e293b",
          borderBottom: "1px solid #334155",
        }}
      >
        <Toolbar
          sx={{
            py: 1.5,
            px: 2,
            minHeight: "72px",
          }}
        >
          <Tooltip title="Back">
            <IconButton
              color="inherit"
              onClick={() => navigate("/dashboard")}
              sx={{ mr: 1 }}
            >
              <ArrowBackIcon />
            </IconButton>
          </Tooltip>

          <Typography
            variant="h6"
            fontWeight={700}
            color="white"
            flexGrow={1}
          >
            Product Detail
          </Typography>

          {isAdmin && product && (
            <Box display="flex" gap={1}>
              <Button
                variant="contained"
                startIcon={<EditIcon />}
                size="small"
                onClick={() =>
                  navigate(`/products/edit/${product._id}`)
                }
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                }}
              >
                Edit
              </Button>

              <Button
                variant="outlined"
                color="error"
                startIcon={<DeleteIcon />}
                size="small"
                onClick={handleDelete}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                }}
              >
                Delete
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Content */}
      <Box
        sx={{
          maxWidth: 650,
          mx: "auto",
          p: 3,
        }}
      >
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            py={10}
          >
            <CircularProgress />
          </Box>
        ) : product ? (
          <Card
            sx={{
              bgcolor: "#1e293b",
              border: "1px solid #334155",
              borderRadius: 3,
              overflow: "hidden",
              color: "white",
            }}
          >
            {/* Product Image */}
            <Box
              sx={{
                height: 280,
                bgcolor: "#0f172a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {product.images?.[0] ? (
                <img
                  src={`${API_BASE}/uploads/${product.images[0]}`}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              ) : (
                <Typography fontSize={70}>
                  📦
                </Typography>
              )}
            </Box>

            <CardContent sx={{ p: 3 }}>
              {/* Product Name */}
              <Typography
                variant="h4"
                fontWeight={700}
                color="white"
                mb={2}
              >
                {product.name}
              </Typography>

              <Divider
                sx={{
                  borderColor: "#334155",
                  mb: 3,
                }}
              />

              {/* Details */}
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography
                  variant="body1"
                  color="grey.400"
                >
                  Price
                </Typography>

                <Chip
                  label={`₹${product.price?.toLocaleString()}`}
                  variant="outlined"
                  color="primary"
                  sx={{
                    color: "white",
                    borderColor: "#3b82f6",
                    fontWeight: 600,
                  }}
                />
              </Box>

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography
                  variant="body1"
                  color="grey.400"
                >
                  Stock
                </Typography>

                <Chip
                  label={product.stock}
                  size="small"
                  color={
                    product.stock > 10
                      ? "success"
                      : "warning"
                  }
                  sx={{
                    color: "white",
                    fontWeight: 600,
                  }}
                />
              </Box>

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography
                  variant="body1"
                  color="grey.400"
                >
                  Product ID
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    color: "#cbd5e1",
                    fontFamily: "monospace",
                  }}
                >
                  {product._id}
                </Typography>
              </Box>

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography
                  variant="body1"
                  color="grey.400"
                >
                  Created
                </Typography>

                <Typography
                  variant="body2"
                  color="white"
                >
                  {new Date(
                    product.createdAt
                  ).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </Typography>
              </Box>

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography
                  variant="body1"
                  color="grey.400"
                >
                  Updated
                </Typography>

                <Typography
                  variant="body2"
                  color="white"
                >
                  {new Date(
                    product.updatedAt
                  ).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ) : null}
      </Box>
    </Box>
  );
}