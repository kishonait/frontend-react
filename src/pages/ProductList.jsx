import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  deleteProduct,
  clearMessages,
} from "../store/slices/productSlice";

import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Chip,
  TextField,
  MenuItem,
  Alert,
  CircularProgress,
  IconButton,
  Tooltip,
  Stack,
  Paper,
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function ProductList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    list: products,
    loading,
    error,
    success,
  } = useSelector((state) => state.products);

  const [user, setUser] = useState(null);

  const [filters, setFilters] = useState({
    name: sessionStorage.getItem("filter_name") || "",
    stock: sessionStorage.getItem("filter_stock") || "",
    date: sessionStorage.getItem("filter_date") || "",
  });

  const [sort, setSort] = useState(
    sessionStorage.getItem("filter_sort") || ""
  );

  // =========================
  // AUTH + FETCH
  // =========================

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      navigate("/");
      return;
    }

    setUser(JSON.parse(storedUser));
    dispatch(fetchProducts(filters));
  }, []);

  // =========================
  // SESSION STORAGE
  // =========================

  useEffect(() => {
    sessionStorage.setItem("filter_name", filters.name);
    sessionStorage.setItem("filter_stock", filters.stock);
    sessionStorage.setItem("filter_date", filters.date);
    sessionStorage.setItem("filter_sort", sort);
  }, [filters, sort]);

  // =========================
  // CLEAR MESSAGE
  // =========================

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        dispatch(clearMessages());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [success, error]);

  // =========================
  // HANDLERS
  // =========================

  const handleSearch = () => {
    dispatch(fetchProducts(filters));
  };

  const handleReset = () => {
    const reset = {
      name: "",
      stock: "",
      date: "",
    };

    setFilters(reset);
    setSort("");

    dispatch(fetchProducts(reset));
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Delete this product?"
    );

    if (confirmDelete) {
      dispatch(deleteProduct(id));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();

    navigate("/");
  };

  // =========================
  // ADMIN CHECK
  // =========================

  const isAdmin = user?.role === "ADMIN";

  // =========================
  // SORTING
  // =========================

  const sortedProducts = [...(products || [])].sort((a, b) =>{
    if (sort === "low") {
      return a.price - b.price;
    }

    if (sort === "high") {
      return b.price - a.price;
    }

    if (sort === "latest") {
      return (
        new Date(b.createdAt) -
        new Date(a.createdAt)
      );
    }

    return 0;
  });

  // =========================
  // TEXTFIELD STYLE
  // =========================

  const inputSx = {
    minWidth: 180,
    flex: 1,

    "& .MuiOutlinedInput-root": {
      color: "white",
      borderRadius: 2,

      "& fieldset": {
        borderColor: "#475569",
      },

      "&:hover fieldset": {
        borderColor: "#6366f1",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#6366f1",
      },
    },

    "& .MuiInputLabel-root": {
      color: "#94a3b8",
    },

    "& .MuiSvgIcon-root": {
      color: "white",
    },

    "& input": {
      color: "white",
    },
  };

  // =========================
  // TABLE COLUMNS
  // =========================

  const columns = [
    {
      field: "image",
      headerName: "Image",
      width: 100,
      sortable: false,

      renderCell: (params) => (
        <Box
          sx={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          {params.row.images?.[0] ? (
            <img
              src={`${API_BASE}/uploads/${params.row.images[0]}`}
              alt="product"
              style={{
                width: 48,
                height: 48,
                borderRadius: 10,
                objectFit: "cover",
                border: "1px solid #334155",
              }}
            />
          ) : (
            <Typography fontSize={26}>
              📦
            </Typography>
          )}
        </Box>
      ),
    },

    {
      field: "name",
      headerName: "Product",
      flex: 1,
      minWidth: 220,

      renderCell: (params) => (
        <Box
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            fontWeight={700}
            color="white"
            fontSize={14}
          >
            {params.row.name}
          </Typography>

          
        </Box>
      ),
    },

    {
      field: "price",
      headerName: "Price",
      width: 150,

      renderCell: (params) => (
        <Chip
          label={`₹${params.row.price?.toLocaleString()}`}
          color="primary"
          variant="outlined"
          size="small"
        />
      ),
    },

    {
      field: "stock",
      headerName: "Stock",
      width: 130,

      renderCell: (params) => (
        <Chip
          label={`${params.row.stock} Qty`}
          color={
            params.row.stock > 10
              ? "success"
              : "warning"
          }
          size="small"
        />
      ),
    },

    {
      field: "createdAt",
      headerName: "Created",
      width: 140,

      renderCell: (params) => (
        <Typography
          fontSize={12}
          color="#cbd5e1"
        >
          {new Date(
            params.row.createdAt
          ).toLocaleDateString("en-GB")}
        </Typography>
      ),
    },

    {
      field: "actions",
      headerName: "Actions",
      width: 180,
      sortable: false,

      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Tooltip title="View">
            <IconButton
              size="small"
              sx={{
                bgcolor: "#0ea5e915",
                color: "#38bdf8",

                "&:hover": {
                  bgcolor: "#0ea5e930",
                },
              }}
              onClick={() =>
                navigate(`/products/${params.row._id}`)
              }
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          {isAdmin && (
            <>
              <Tooltip title="Edit">
                <IconButton
                  size="small"
                  sx={{
                    bgcolor: "#6366f115",
                    color: "#818cf8",

                    "&:hover": {
                      bgcolor: "#6366f130",
                    },
                  }}
                  onClick={() =>
                    navigate(
                      `/products/edit/${params.row._id}`
                    )
                  }
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Delete">
                <IconButton
                  size="small"
                  sx={{
                    bgcolor: "#ef444415",
                    color: "#f87171",

                    "&:hover": {
                      bgcolor: "#ef444430",
                    },
                  }}
                  onClick={() =>
                    handleDelete(params.row._id)
                  }
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Stack>
      ),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#0f172a",
      }}
    >
      {/* ================= NAVBAR ================= */}

      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "#1e293b",
          borderBottom: "1px solid #334155",
        }}
      >
        <Toolbar>
          <Avatar
            sx={{
              bgcolor: "#6366f1",
              width: 38,
              height: 38,
            }}
          >
            {user?.name?.[0]?.toUpperCase()}
          </Avatar>

          <Box sx={{ ml: 2, flexGrow: 1 }}>
            <Typography
              color="white"
              fontWeight={700}
              fontSize={14}
            >
              {user?.name}
            </Typography>

            <Typography
              color="#94a3b8"
              fontSize={12}
            >
              {user?.role}
            </Typography>
          </Box>

          {isAdmin && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() =>
                navigate("/products/create")
              }
              sx={{
                borderRadius: 2,
                textTransform: "none",
                mr: 1,
              }}
            >
              Add Product
            </Button>
          )}

          <Tooltip title="Logout">
            <IconButton
              onClick={handleLogout}
              sx={{
                color: "#f87171",
              }}
            >
              <LogoutIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      {/* ================= CONTENT ================= */}

      <Box
        sx={{
          maxWidth: 1250,
          mx: "auto",
          p: 3,
        }}
      >
        {/* ALERTS */}

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 3 }}
          >
            {error}
          </Alert>
        )}

        {success && (
          <Alert
            severity="success"
            sx={{ mb: 3 }}
          >
            {success}
          </Alert>
        )}

        {/* ================= FILTER ================= */}

        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 4,
            bgcolor: "#1e293b",
            border: "1px solid #334155",
          }}
        >
          <Typography
            color="white"
            fontWeight={700}
            mb={3}
            fontSize={18}
          >
            Filter Products
          </Typography>

          <Stack
            direction={{
              xs: "column",
              md: "row",
            }}
            spacing={2}
            mb={3}
          >
            <TextField
              label="Product Name"
              size="small"
              value={filters.name}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  name: e.target.value,
                })
              }
              sx={inputSx}
            />

            <TextField
              label="Min Stock"
              type="number"
              size="small"
              value={filters.stock}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  stock: e.target.value,
                })
              }
              sx={inputSx}
            />

            <TextField
              label=""
              type="date"
              size="small"
              value={filters.date}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  date: e.target.value,
                })
              }
              InputLabelProps={{
                shrink: true,
              }}
              sx={inputSx}
            />

            <TextField
              select
              label="Sort"
              size="small"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
              sx={inputSx}
            >
              <MenuItem value="">
                Default
              </MenuItem>

              <MenuItem value="low">
                Price Low → High
              </MenuItem>

              <MenuItem value="high">
                Price High → Low
              </MenuItem>

              <MenuItem value="latest">
                Latest
              </MenuItem>
            </TextField>
          </Stack>

          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<SearchIcon />}
              onClick={handleSearch}
              sx={{
                borderRadius: 2,
                textTransform: "none",
              }}
            >
              Search
            </Button>

            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={handleReset}
              sx={{
                borderRadius: 2,
                textTransform: "none",
                borderColor: "#475569",
                color: "white",
              }}
            >
              Reset
            </Button>
          </Stack>
        </Paper>

        {/* ================= TABLE ================= */}

        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            bgcolor: "#1e293b",
            border: "1px solid #334155",
          }}
        >
          <Box
            sx={{
              px: 3,
              py: 2,
              borderBottom: "1px solid #334155",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              color="white"
              fontWeight={700}
              fontSize={18}
            >
              Product List
            </Typography>

            <Chip
              label={`${products.length} Products`}
              color="primary"
              variant="outlined"
            />
          </Box>

          {loading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                py: 10,
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <DataGrid
              rows={sortedProducts}
              columns={columns}
              getRowId={(row) => row._id}
              autoHeight
              disableVirtualization
              disableRowSelectionOnClick
              pageSizeOptions={[5, 10, 25]}
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 10,
                  },
                },
              }}
              rowHeight={72}
              sx={{
                border: "none",
                bgcolor: "#1e293b",
                color: "white",

                "& .MuiDataGrid-columnHeaders": {
                  bgcolor: "#0f172a",
                  borderBottom:
                    "1px solid #334155",
                },

                "& .MuiDataGrid-columnHeaderTitle": {
                  fontWeight: 700,
                  color: "#334155",
                },

                "& .MuiDataGrid-cell": {
                  borderColor: "#334155",
                  outline: "none !important",
                },

                "& .MuiDataGrid-row": {
                  borderBottom:
                    "1px solid #334155",
                },

                "& .MuiDataGrid-row:hover": {
                  bgcolor: "#273449",
                },

                "& .MuiDataGrid-footerContainer": {
                  bgcolor: "#0f172a",
                  borderTop:
                    "1px solid #334155",
                },

                "& .MuiTablePagination-root": {
                  color: "white",
                },

                "& .MuiSvgIcon-root": {
                  color: "white",
                },
              }}
            />
          )}
        </Paper>
      </Box>
    </Box>
  );
}