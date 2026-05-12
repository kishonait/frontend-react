import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createProduct, updateProduct, fetchProductById, clearMessages } from "../store/slices/productSlice";
import {
  Box, AppBar, Toolbar, Typography, Button, Card,
  CardContent, TextField, Alert, CircularProgress,
  IconButton, Tooltip, Stack,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SaveIcon from "@mui/icons-material/Save";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

export default function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();
  const isEdit = Boolean(id);

  const { selected: product, loading, error, success } = useSelector(state => state.products);

  const [formData, setFormData] = useState({ name: "", price: "", stock: "" });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formError, setFormError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return navigate("/");
    if (isEdit) dispatch(fetchProductById(id));
  }, [id]);

  useEffect(() => {
    if (isEdit && product) {
      setFormData({ name: product.name, price: product.price, stock: product.stock });
    }
  }, [product]);

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => {
        dispatch(clearMessages());
        navigate("/dashboard");
      }, 1000);
      return () => clearTimeout(t);
    }
  }, [success]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearMessages()), 3000);
      return () => clearTimeout(t);
    }
  }, [error]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = () => {
    setFormError("");
    if (!formData.name || !formData.price || !formData.stock)
      return setFormError("All fields required!");

    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("price", formData.price);
    fd.append("stock", formData.stock);
    if (imageFile) fd.append("images", imageFile);

    if (isEdit) {
      dispatch(updateProduct({ id, formData: fd }));
    } else {
      dispatch(createProduct(fd));
    }
  };

  const fieldSx = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#fff", // ✅ white input box

      "& fieldset": {
        borderColor: "#cbd5e1",
      },

      "&:hover fieldset": {
        borderColor: "#6366f1",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#6366f1",
      },
    },

    "& .MuiInputBase-input": {
      color: "#000", // ✅ typed text black
    },

    "& .MuiInputLabel-root": {
      color: "#64748b",
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#6366f1",
    },
  };





  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#0f172a" }}>

      {/* APPBAR */}
      <AppBar position="static" sx={{ bgcolor: "#1e293b", borderBottom: "1px solid #334155" }} elevation={0}>
        <Toolbar sx={{ gap: 1 }}>
          <Tooltip title="Back">
            <IconButton color="inherit" onClick={() => navigate("/dashboard")}>
              <ArrowBackIcon />
            </IconButton>
          </Tooltip>
          <Typography variant="h6" fontWeight={600} color="white" flexGrow={1} ml={1}>
            {isEdit ? "Edit Product" : "Create Product"}
          </Typography>
          <Button
            variant="contained"
            startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
            onClick={handleSubmit}
            disabled={loading}
            sx={{ borderRadius: 2, px: 3 }}
            size="small"
          >
            {loading ? "Saving..." : isEdit ? "Update" : "Create"}
          </Button>
        </Toolbar>
      </AppBar>

      {/* PAGE CONTENT */}
      <Box sx={{ display: "flex", justifyContent: "center", px: 3, py: 5 }}>
        <Box sx={{ width: "100%", maxWidth: 580 }}>

          {/* Alerts */}
          {(formError || error) && (
            <Alert severity="error" sx={{ mb: 3 }}>{formError || error}</Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>
          )}

          <Card sx={{ bgcolor: "#1e293b", border: "1px solid #334155", borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>

              {loading && isEdit && !product ? (
                <Box display="flex" justifyContent="center" py={8}>
                  <CircularProgress />
                </Box>
              ) : (
                <Stack spacing={3}>

                  <TextField
                    label="Product Name"
                    fullWidth
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    sx={fieldSx}
                  />

                  <TextField
                    label="Price"
                    type="number"
                    fullWidth
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                    sx={fieldSx}
                  />

                  <TextField
                    label="Stock"
                    type="number"
                    fullWidth
                    value={formData.stock}
                    onChange={e => setFormData({ ...formData, stock: e.target.value })}
                    sx={fieldSx}
                  />

                  {/* Image Upload */}
                  <Box>
                    <Typography variant="body2" color="grey.400" mb={1.5}>
                      {isEdit ? "Image (optional — leave empty to keep existing)" : "Image"}
                    </Typography>

                    <Button
                      component="label"
                      variant="outlined"
                      startIcon={<CloudUploadIcon />}
                      fullWidth
                      sx={{
                        borderRadius: 2,
                        borderColor: "#334155",
                        color: "grey.300",
                        py: 1.5,
                        "&:hover": { borderColor: "#6366f1", bgcolor: "transparent" },
                      }}
                    >
                      {imageFile ? imageFile.name : "Choose Image"}
                      <input type="file" accept="image/*" hidden onChange={handleImageChange} />
                    </Button>

                    {imagePreview && (
                      <Box
                        mt={2}
                        sx={{
                          height: 200,
                          borderRadius: 2,
                          overflow: "hidden",
                          border: "1px solid #334155",
                        }}
                      >
                        <img
                          src={imagePreview}
                          alt="preview"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </Box>
                    )}
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={handleSubmit}
                    disabled={loading}
                    sx={{ borderRadius: 2, py: 1.5, fontWeight: 700, fontSize: 15, mt: 1 }}
                  >
                    {loading
                      ? <CircularProgress size={22} color="inherit" />
                      : isEdit ? "Update Product →" : "Create Product →"
                    }
                  </Button>

                </Stack>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}