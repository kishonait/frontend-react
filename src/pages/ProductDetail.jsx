import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById, deleteProduct, clearMessages } from "../store/slices/productSlice";
import {
  Box, AppBar, Toolbar, Typography, Button, Card,
  CardContent, Chip, Alert, CircularProgress, Divider,
  IconButton, Tooltip,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selected: product, loading, error } = useSelector(state => state.products);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");
  const isAdmin = user?.role === "ADMIN";

  useEffect(() => {
    if (!token) return navigate("/");
    dispatch(fetchProductById(id));
  }, [id]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearMessages()), 3000);
      return () => clearTimeout(t);
    }
  }, [error]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this product?")) return;
    await dispatch(deleteProduct(id));
    navigate("/dashboard");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#0f172a" }}>

     <AppBar
  position="static"
  sx={{
    bgcolor: "#1e293b",
    borderBottom: "1px solid #334155",
  }}
  elevation={0}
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
      fontWeight={600}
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
          sx={{ borderRadius: 2 }}
        >
          Edit
        </Button>

        <Button
          variant="outlined"
          color="error"
          startIcon={<DeleteIcon />}
          size="small"
          onClick={handleDelete}
          sx={{ borderRadius: 2 }}
        >
          Delete
        </Button>
      </Box>
    )}
  </Toolbar>
</AppBar>

      <Box sx={{ maxWidth: 600, mx: "auto", p: 3 }}>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {loading ? (
          <Box display="flex" justifyContent="center" py={10}>
            <CircularProgress />
          </Box>
        ) : product ? (
          <Card sx={{ bgcolor: "#1e293b", border: "1px solid #334155", borderRadius: 3, overflow: "hidden" }}>

            {/* Image */}
            <Box
              sx={{
                height: 260,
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
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={e => { e.target.style.display = "none"; }}
                />
              ) : (
                <Typography fontSize={64}>📦</Typography>
              )}
            </Box>

            <CardContent sx={{ p: 3 }}>

              <Typography variant="h5" fontWeight={700} color="white" mb={2}>
                {product.name}
              </Typography>

              <Divider sx={{ borderColor: "#334155", mb: 2 }} />

              {/* Details */}
              {[
                {
                  label: "Price",
                  value: <Chip label={`₹${product.price?.toLocaleString()}`} color="primary" variant="outlined" />,
                },
                {
                  label: "Stock",
                  value: (
                    <Chip
                      label={product.stock}
                      color={product.stock > 10 ? "success" : "warning"}
                      size="small"
                    />
                  ),
                },
                {
                  label: "Product ID",
                  value: (
                    <Typography variant="caption" color="grey.400" fontFamily="monospace">
                      {product._id}
                    </Typography>
                  ),
                },
                {
                  label: "Created",
                  value: (
                    <Typography variant="body2" color="grey.300">
                      {new Date(product.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit", month: "long", year: "numeric",
                      })}
                    </Typography>
                  ),
                },
                {
                  label: "Updated",
                  value: (
                    <Typography variant="body2" color="grey.300">
                      {new Date(product.updatedAt).toLocaleDateString("en-GB", {
                        day: "2-digit", month: "long", year: "numeric",
                      })}
                    </Typography>
                  ),
                },
              ].map(({ label, value }) => (
                <Box key={label} display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
                  <Typography variant="body2" color="grey.400">{label}</Typography>
                  {value}
                </Box>
              ))}
            </CardContent>
          </Card>
        ) : null}
      </Box>
    </Box>
  );
}