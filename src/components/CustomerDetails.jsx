import React, { useState, useEffect } from "react";
import {
  Box, Card, CardContent, Typography,
  Table, TableBody, TableCell, TableHead, TableRow,
  Avatar, IconButton, Pagination,
  TextField, InputAdornment, TableContainer,
  Tooltip, Dialog, DialogTitle, DialogContent,
  DialogActions, Button, List, ListItem,
  ListItemIcon, ListItemText, Chip,
  MenuItem, Select, FormControl, InputLabel,
  Snackbar, Alert
} from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import no_user from "../assets/no_user.png";

import {
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Description as DescriptionIcon,
  WarningAmber,
  FilterList,
  DirectionsCar,
  TwoWheeler,
  LocalShipping,
  ContentCopy,
  Visibility,
  ArrowUpward,
  ArrowDownward,
  Refresh as RefreshIcon
} from "@mui/icons-material";

import CustomerDetailsView from "./CustomerDetailsView";

export default function CustomerDetails({
  users,
  currentUsers,
  searchTerm,
  setSearchTerm,
  page,
  setPage,
  rowsPerPage,
  filteredUsers,
  handleEditUser,
  handleDeleteUser,
  handleFilePreview,
  searchColumn,
  setSearchColumn,
  statusFilter,
  setStatusFilter,
  getUserStatus, setActiveSection
}) {
  const [openFileDialog, setOpenFileDialog] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [viewDetailsDialog, setViewDetailsDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Loading state for refresh
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Sorting state
  const [sortOrder, setSortOrder] = useState("asc");

  /* ✅ PASTE HERE */
  React.useEffect(() => {
    setPage(0);
  }, [sortOrder, searchTerm, statusFilter, searchColumn]);


  const handleOpenFiles = (files) => {
    setSelectedFiles(files || []);
    setOpenFileDialog(true);
  };

  const handleCloseFiles = () => {
    setSelectedFiles([]);
    setOpenFileDialog(false);
  };

  const handlePreview = (file) => {
    if (handleFilePreview) {
      handleFilePreview(file);
    } else {
      if (file.type?.startsWith("image")) {
        setPreviewImage(file.url);
        return;
      }
      if (file.type === "application/pdf") {
        window.open(file.url, "_blank");
        return;
      }
      window.open(file.url, "_blank");
    }
  };

  const handleOpenDelete = (id) => {
    setDeleteUserId(id);
    setOpenDeleteDialog(true);
  };

  const handleCloseDelete = () => {
    setDeleteUserId(null);
    setOpenDeleteDialog(false);
  };

  // Toggle sort order function
  const toggleSortOrder = () => {
    setSortOrder(prev => prev === "asc" ? "desc" : "asc");
  };

  // Refresh data function
  const handleRefresh = () => {
    setIsRefreshing(true);

    setTimeout(() => {
      setSnackbar({
        open: true,
        message: "Data refreshed successfully!",
        severity: "success"
      });
      setIsRefreshing(false);

      // Reset search and filters
      setSearchTerm("");
      setPage(0);
      setSearchColumn("all");
      setStatusFilter("all");
    }, 1000);
  };

  const getStatusColor = (endDate) => {
    if (!endDate) return "default";

    const end = new Date(endDate);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "error";
    if (diffDays <= 15) return "warning";
    return "success";
  };

  const getStatusText = (endDate) => {
    if (!endDate) return "No Date";
    const end = new Date(endDate);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Expired";
    if (diffDays <= 15) return "Expiring Soon";
    return "Active";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Not Set";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return "Invalid Date";
    }
  };

  const getStatusFilteredUsers = () => {
    if (statusFilter === "all") return filteredUsers;
    return filteredUsers.filter(user => {
      const status = getStatusText(user.endDate).toLowerCase();
      return status === statusFilter.toLowerCase();
    });
  };

  const statusFilteredUsers = getStatusFilteredUsers();

  // ✅ TRUE alphabetical order (case-insensitive)
  const sortedUsers = [...getStatusFilteredUsers()].sort((a, b) => {
    const nameA = (a.name || "").trim();
    const nameB = (b.name || "").trim();

    return sortOrder === "asc"
      ? nameA.localeCompare(nameB, undefined, { sensitivity: "base" })
      : nameB.localeCompare(nameA, undefined, { sensitivity: "base" });
  });

  // Only show 5 rows per page
  const displayedUsers = sortedUsers.slice(page * 5, (page + 1) * 5);

  const truncateEmail = (email) => {
    if (!email) return "--";
    if (email.length <= 15) return email;

    const atIndex = email.indexOf('@');
    if (atIndex === -1) return email;

    const username = email.substring(0, atIndex);
    const domain = email.substring(atIndex);

    if (username.length <= 7) return email;

    return `${username.substring(0, 7)}...${domain}`;
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setSnackbar({
        open: true,
        message: "Email copied to clipboard!",
        severity: "success"
      });
    });
  };

  const getVehicleIcon = (type) => {
    switch ((type || "car")?.toLowerCase()) {
      case "bike": return <TwoWheeler fontSize="small" />;
      case "truck": return <LocalShipping fontSize="small" />;
      default: return <DirectionsCar fontSize="small" />;
    }
  };

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setViewDetailsDialog(true);
  };

  const getVehicleCountByType = (vehicles, type) => {
    if (!vehicles) return 0;
    return vehicles.filter(v => v.type?.toLowerCase() === type.toLowerCase()).length;
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3, pt: 1, fontFamily: "'Poppins', sans-serif" }}>
      <Box>
        <Typography
          onClick={() => setActiveSection("registration")}
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            fontFamily: "'Poppins', sans-serif"
          }}
        >
          <ArrowBackIcon sx={{ mr: 1 }} />
          Back
        </Typography>
      </Box>
      <Card>
        <CardContent>
          <Box sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            flexWrap: "wrap",
            gap: 2
          }}>
            <Typography variant="h5" color="#667eea" fontWeight={700} sx={{ fontFamily: "'Poppins', sans-serif" }}>
              Customer Details
            </Typography>

            <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
              {/* Refresh Button */}
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  sx={{
                    border: "1px solid",
                    borderColor: "primary.main",
                    color: "primary.main",
                    fontFamily: "'Poppins', sans-serif",
                    "&:hover": {
                      backgroundColor: "primary.main",
                      color: "white"
                    }
                  }}
                >
                  <RefreshIcon
                    sx={{
                      animation: isRefreshing ? "spin 1s linear infinite" : "none",
                      "@keyframes spin": {
                        "0%": { transform: "rotate(0deg)" },
                        "100%": { transform: "rotate(360deg)" }
                      }
                    }}
                  />
                </IconButton>
              </Tooltip>

              {/* Sort Order Button */}
              <Tooltip title={`Sort ${sortOrder === "asc" ? "A→Z" : "Z→A"}`}>
                <IconButton
                  onClick={toggleSortOrder}
                  sx={{
                    border: "1px solid",
                    borderColor: "primary.main",
                    color: "primary.main",
                    fontFamily: "'Poppins', sans-serif",
                    "&:hover": {
                      backgroundColor: "primary.main",
                      color: "white"
                    }
                  }}
                >
                  {sortOrder === "asc" ? <ArrowUpward /> : <ArrowDownward />}
                </IconButton>
              </Tooltip>

              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel sx={{ fontFamily: "'Poppins', sans-serif" }}>Search In</InputLabel>
                <Select
                  value={searchColumn}
                  label="Search In"
                  onChange={(e) => setSearchColumn(e.target.value)}
                  sx={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  <MenuItem value="all" sx={{ fontFamily: "'Poppins', sans-serif" }}>All Columns</MenuItem>
                  <MenuItem value="name" sx={{ fontFamily: "'Poppins', sans-serif" }}>Name</MenuItem>
                  <MenuItem value="phone" sx={{ fontFamily: "'Poppins', sans-serif" }}>Phone</MenuItem>
                  <MenuItem value="location" sx={{ fontFamily: "'Poppins', sans-serif" }}>Location</MenuItem>
                  <MenuItem value="email" sx={{ fontFamily: "'Poppins', sans-serif" }}>Email</MenuItem>
                  <MenuItem value="vehicleNumber" sx={{ fontFamily: "'Poppins', sans-serif" }}>Vehicle Number</MenuItem>
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel sx={{ fontFamily: "'Poppins', sans-serif" }}>Status</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value)}
                  startAdornment={<FilterList fontSize="small" sx={{ mr: 1 }} />}
                  sx={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  <MenuItem value="all" sx={{ fontFamily: "'Poppins', sans-serif" }}>All Status</MenuItem>
                  <MenuItem value="active" sx={{ fontFamily: "'Poppins', sans-serif" }}>Active</MenuItem>
                  <MenuItem value="expiring soon" sx={{ fontFamily: "'Poppins', sans-serif" }}>Expiring Soon</MenuItem>
                  <MenuItem value="expired" sx={{ fontFamily: "'Poppins', sans-serif" }}>Expired</MenuItem>
                  <MenuItem value="no date" sx={{ fontFamily: "'Poppins', sans-serif" }}>No Date</MenuItem>
                </Select>
              </FormControl>

              <TextField
                size="small"
                placeholder={`Search in ${searchColumn === "all" ? "all columns" : searchColumn}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  minWidth: 250,
                  "& .MuiOutlinedInput-root": {
                    fontFamily: "'Poppins', sans-serif",
                  },
                  "& .MuiInputLabel-root": {
                    fontFamily: "'Poppins', sans-serif",
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  )
                }}
              />
            </Box>
          </Box>

          <Box sx={{
            display: "flex",
            gap: 2,
            mb: 3,
            flexWrap: "wrap",
            justifyContent: "center"
          }}>
            <Chip
              label={`Total: ${users.length}`}
              color="primary"
              variant="outlined"
              sx={{ fontFamily: "'Poppins', sans-serif" }}
            />
            <Chip
              label={`Active: ${users.filter(u => getStatusText(u.endDate) === "Active").length}`}
              color="success"
              variant="outlined"
              sx={{ fontFamily: "'Poppins', sans-serif" }}
            />
            <Chip
              label={`Expiring: ${users.filter(u => getStatusText(u.endDate) === "Expiring Soon").length}`}
              color="warning"
              variant="outlined"
              sx={{ fontFamily: "'Poppins', sans-serif" }}
            />
            <Chip
              label={`Expired: ${users.filter(u => getStatusText(u.endDate) === "Expired").length}`}
              color="error"
              variant="outlined"
              sx={{ fontFamily: "'Poppins', sans-serif" }}
            />
            <Chip
              icon={<DirectionsCar />}
              label={`Cars: ${users.reduce((acc, u) => acc + getVehicleCountByType(u.vehicles, 'car'), 0)}`}
              variant="outlined"
              sx={{ fontFamily: "'Poppins', sans-serif" }}
            />
            <Chip
              icon={<TwoWheeler />}
              label={`Bikes: ${users.reduce((acc, u) => acc + getVehicleCountByType(u.vehicles, 'bike'), 0)}`}
              variant="outlined"
              sx={{ fontFamily: "'Poppins', sans-serif" }}
            />
            <Chip
              icon={<LocalShipping />}
              label={`Trucks: ${users.reduce((acc, u) => acc + getVehicleCountByType(u.vehicles, 'truck'), 0)}`}
              variant="outlined"
              sx={{ fontFamily: "'Poppins', sans-serif" }}
            />
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "action.hover" }}>
                  {["S.No", "Name", "Phone", "Location", "Email", "Vehicle", "End Date", "Status", "Files", "Actions"]
                    .map(h => (
                      <TableCell
                        key={h}
                        sx={{
                          fontWeight: 700,
                          whiteSpace: "nowrap",
                          fontFamily: "'Poppins', sans-serif"
                        }}
                      >
                        {h}
                      </TableCell>
                    ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {displayedUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} style={{ textAlign: "center", padding: "40px" }}>
                      <img
                        src={no_user}
                        alt="No users illustration"
                        style={{ maxWidth: "300px", height: "auto" }}
                      />
                    </TableCell>
                  </TableRow>
                ) : (
                  displayedUsers.map((u, i) => (
                    <TableRow key={u.id || i} hover sx={{ '&:hover': { backgroundColor: 'action.hover' } }}>
                      <TableCell sx={{ fontFamily: "'Poppins', sans-serif" }}>
                        {sortOrder === "asc" ? i + 1 + page * 5 : sortedUsers.length - (i + page * 5)}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                          <Avatar sx={{ bgcolor: "#667eea", width: 36, height: 36 }}>
                            {(u.name || "?").charAt(0).toUpperCase()}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={500} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                              {u.name || "--"}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ fontFamily: "'Poppins', sans-serif" }}>{u.phone || "--"}</TableCell>
                      <TableCell sx={{ fontFamily: "'Poppins', sans-serif" }}>{u.location || "--"}</TableCell>
                      <TableCell>
                        {u.email ? (
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Tooltip title="Copy email">
                              <IconButton
                                size="small"
                                onClick={() => copyToClipboard(u.email)}
                                sx={{
                                  color: "primary.main",
                                  fontFamily: "'Poppins', sans-serif",
                                  "&:hover": { backgroundColor: "primary.light", color: "white" }
                                }}
                              >
                                <ContentCopy fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        ) : (
                          <Typography sx={{ fontFamily: "'Poppins', sans-serif" }}>--</Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        {u.vehicles?.filter(v => v.number?.trim()).length > 0 ? (
                          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                            {u.vehicles
                              .filter(v => v.number?.trim())
                              .slice(0, 1)
                              .map((vehicle, idx) => (
                                <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                  {getVehicleIcon(vehicle.type)}
                                  <Typography variant="body2" component="span" fontWeight={500} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                                    {vehicle.number}
                                  </Typography>
                                </Box>
                              ))}
                            {u.vehicles.filter(v => v.number?.trim()).length > 1 && (
                              <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                                +{u.vehicles.filter(v => v.number?.trim()).length - 1} more
                              </Typography>
                            )}
                          </Box>
                        ) : (
                          <Typography color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>--</Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                          {formatDate(u.endDate)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={getStatusText(u.endDate)}
                          color={getStatusColor(u.endDate)}
                          size="small"
                          sx={{ fontWeight: 600, minWidth: 100, fontFamily: "'Poppins', sans-serif" }}
                        />
                      </TableCell>
                      <TableCell>
                        {u.documents?.length > 0 ? (
                          <Tooltip title={`${u.documents.length} file(s)`}>
                            <Chip
                              label={`${u.documents.length} File(s)`}
                              color="primary"
                              variant="outlined"
                              size="small"
                              sx={{ cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}
                              onClick={() => handleOpenFiles(u.documents)}
                              icon={<DescriptionIcon fontSize="small" />}
                            />
                          </Tooltip>
                        ) : (
                          <Chip
                            label="No Files"
                            size="small"
                            variant="outlined"
                            sx={{ fontFamily: "'Poppins', sans-serif" }}
                          />
                        )}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Tooltip title="View Details">
                            <IconButton
                              size="small"
                              onClick={() => handleViewDetails(u)}
                              color="info"
                            >
                              <Visibility fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit User">
                            <IconButton
                              size="small"
                              onClick={() => handleEditUser(u)}
                              color="primary"
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete User">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleOpenDelete(u.id)}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 3 }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
              Showing {displayedUsers.length} of {sortedUsers.length} users • Page {page + 1} of {Math.ceil(sortedUsers.length / 5)}
            </Typography>
            <Pagination
              page={page + 1}
              count={Math.ceil(sortedUsers.length / 5)}
              onChange={(e, v) => setPage(v - 1)}
              color="primary"
              showFirstButton
              showLastButton
            />
          </Box>

        </CardContent>
      </Card>

      {/* Customer Details View Dialog */}
      <CustomerDetailsView
        open={viewDetailsDialog}
        onClose={() => setViewDetailsDialog(false)}
        user={selectedUser}
        getUserStatus={getUserStatus}
        handleEditUser={handleEditUser}
        handleFilePreview={handlePreview}
      />

      {/* File Preview Dialog */}
      <Dialog open={openFileDialog} onClose={handleCloseFiles} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1, fontFamily: "'Poppins', sans-serif" }}>
          <DescriptionIcon color="primary" />
          Uploaded Documents
        </DialogTitle>

        <DialogContent>
          {selectedFiles.length === 0 ? (
            <Typography color="text.secondary" sx={{ textAlign: "center", py: 3, fontFamily: "'Poppins', sans-serif" }}>
              No files uploaded
            </Typography>
          ) : (
            <List>
              {selectedFiles.map((file, index) => (
                <ListItem
                  key={index}
                  sx={{
                    cursor: "pointer",
                    borderRadius: 1,
                    mb: 0.5,
                    fontFamily: "'Poppins', sans-serif",
                    "&:hover": { backgroundColor: "action.hover" }
                  }}
                  onClick={() => handlePreview(file)}
                >
                  <ListItemIcon>
                    <DescriptionIcon color="action" />
                  </ListItemIcon>
                  <ListItemText
                    primaryTypographyProps={{ fontFamily: "'Poppins', sans-serif" }}
                    secondaryTypographyProps={{ fontFamily: "'Poppins', sans-serif" }}
                    primary={file.name}
                    secondary={`Click to ${file.type?.startsWith("image") ? "preview" : "view"}`}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseFiles} sx={{ fontFamily: "'Poppins', sans-serif" }}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Image Preview Dialog */}
      <Dialog
        open={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogContent sx={{ display: "flex", justifyContent: "center", p: 3 }}>
          <img
            src={previewImage}
            alt="Preview"
            style={{
              maxWidth: "100%",
              maxHeight: "70vh",
              borderRadius: 8,
              objectFit: "contain"
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPreviewImage(null)} sx={{ fontFamily: "'Poppins', sans-serif" }}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDeleteDialog} onClose={handleCloseDelete}>
        <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1, fontFamily: "'Poppins', sans-serif" }}>
          <WarningAmber color="error" /> Confirm Delete
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontFamily: "'Poppins', sans-serif" }}>
            Are you sure you want to delete this user? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDelete} sx={{ fontFamily: "'Poppins', sans-serif" }}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              handleDeleteUser(deleteUserId);
              handleCloseDelete();
            }}
            sx={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for copy notification */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{ fontFamily: "'Poppins', sans-serif" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}