import React, { useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Box, Typography, Avatar, Chip, Paper, Grid,
  Divider, IconButton, Tooltip, alpha,
  List, ListItem, ListItemIcon, ListItemText,
  Table, TableBody, TableCell, TableRow,
  Stack
} from "@mui/material";
import {
  Close as CloseIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationOnIcon,
  Event as EventIcon,
  DirectionsCar,
  TwoWheeler,
  LocalShipping,
  Description as DescriptionIcon,
  FileCopy as FileCopyIcon,
  Edit as EditIcon,
  Download as DownloadIcon
} from "@mui/icons-material";

const getVehicleIcon = (type) => {
  switch((type || "car")?.toLowerCase()) {
    case "bike": return <TwoWheeler fontSize="small" />;
    case "truck": return <LocalShipping fontSize="small" />;
    default: return <DirectionsCar fontSize="small" />;
  }
};

const getStatusColor = (endDate, getUserStatus) => {
  if (getUserStatus) {
    const status = getUserStatus(endDate);
    switch (status) {
      case "Expired": return "error";
      case "Expiring Soon": return "warning";
      case "Active": return "success";
      default: return "default";
    }
  }

  if (!endDate) return "default";
  const end = new Date(endDate);
  const today = new Date();
  const diffTime = end - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return "error";
  if (diffDays <= 30) return "warning";
  return "success";
};

const getStatusText = (endDate, getUserStatus) => {
  if (getUserStatus) {
    return getUserStatus(endDate);
  }

  if (!endDate) return "No Date";
  const end = new Date(endDate);
  const today = new Date();
  const diffTime = end - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return "Expired";
  if (diffDays <= 30) return "Expiring Soon";
  return "Active";
};

const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + " bytes";
  else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
  else return (bytes / 1048576).toFixed(1) + " MB";
};

export default function CustomerDetailsView({
  open,
  onClose,
  user,
  getUserStatus,
  handleEditUser,
  handleFilePreview
}) {
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  if (!user) return null;

  const copyToClipboard = (text, message) => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setSnackbar({
        open: true,
        message: message || "Copied to clipboard!",
        severity: "success"
      });
      setTimeout(() => setSnackbar({ ...snackbar, open: false }), 3000);
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Not Set";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return "Invalid Date";
    }
  };

  const handleDownloadFile = (file) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Dialog 
        open={open} 
        onClose={onClose}
        maxWidth="lg"
        fullWidth
        scroll="paper"
        sx={{
          "& .MuiDialog-paper": {
            maxWidth: "1100px",
            maxHeight: "95vh",
            margin: "20px",
            borderRadius: "12px"
          }
        }}
      >
        <DialogTitle sx={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          backgroundColor: "#f5f5f5",
          py: 2.5,
          px: 3,
          borderBottom: "1px solid #e0e0e0"
        }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <PersonIcon color="primary" />
            <Typography variant="h6" fontWeight={600}>
              Customer Details
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small" sx={{ color: "text.secondary" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <DialogContent sx={{ py: 3, px: 3 }}>
          {/* Horizontal Personal Information Section */}
          <Paper sx={{ 
            p: 3, 
            borderRadius: 2, 
            mb: 3,
            border: "1px solid #e0e0e0",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight={700} 
              gutterBottom 
              color="primary"
              sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}
            >
              <PersonIcon fontSize="small" />
              Personal Information
            </Typography>
            
            <Grid container spacing={3} alignItems="center">
              {/* Avatar and Name Section */}
              <Grid xs={12} md={3}>
                <Box sx={{ textAlign: "center" }}>
                  <Avatar sx={{ 
                    bgcolor: "#667eea", 
                    width: 90, 
                    height: 90,
                    fontSize: "2.2rem",
                    mx: "auto",
                    mb: 2,
                    border: "3px solid #e0e0e0"
                  }}>
                    {(user.name || "?").charAt(0).toUpperCase()}
                  </Avatar>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                    {user.name || "--"}
                  </Typography>
                  <Chip
                    label={getStatusText(user.endDate, getUserStatus)}
                    color={getStatusColor(user.endDate, getUserStatus)}
                    size="medium"
                    sx={{ 
                      fontWeight: 600, 
                      px: 2,
                      height: "28px",
                      fontSize: "0.85rem"
                    }}
                  />
                </Box>
              </Grid>

              {/* Contact Information - Horizontal Layout */}
              <Grid xs={12} md={9}>
                <Grid container spacing={3}>
                  {/* Phone Section */}
                  <Grid xs={12} md={4}>
                    <Paper sx={{ 
                      p: 2.5, 
                      borderRadius: 2,
                      height: "100%",
                      backgroundColor: alpha("#667eea", 0.03),
                      border: "1px solid #e0e0e0",
                      transition: "all 0.2s",
                      "&:hover": {
                        backgroundColor: alpha("#667eea", 0.06),
                        transform: "translateY(-2px)"
                      }
                    }}>
                      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                        <Box sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 48,
                          height: 48,
                          borderRadius: "12px",
                          backgroundColor: "#667eea",
                          color: "white",
                          flexShrink: 0
                        }}>
                          <PhoneIcon fontSize="small" />
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography 
                            variant="caption" 
                            color="text.secondary" 
                            sx={{ 
                              mb: 1, 
                              display: "block",
                              fontWeight: 600,
                              fontSize: "0.75rem",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px"
                            }}
                          >
                            Phone Number
                          </Typography>
                          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography fontWeight={600} fontSize="1rem" sx={{ color: "#333" }}>
                              {user.phone || "--"}
                            </Typography>
                            <Tooltip title="Copy phone number">
                              <IconButton
                                size="small"
                                onClick={() => copyToClipboard(user.phone, "Phone number copied!")}
                                sx={{ color: "text.secondary" }}
                              >
                                <FileCopyIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>

                  {/* Email Section */}
                  <Grid xs={12} md={4}>
                    <Paper sx={{ 
                      p: 2.5, 
                      borderRadius: 2,
                      height: "100%",
                      backgroundColor: alpha("#667eea", 0.03),
                      border: "1px solid #e0e0e0",
                      transition: "all 0.2s",
                      "&:hover": {
                        backgroundColor: alpha("#667eea", 0.06),
                        transform: "translateY(-2px)"
                      }
                    }}>
                      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                        <Box sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 48,
                          height: 48,
                          borderRadius: "12px",
                          backgroundColor: "#667eea",
                          color: "white",
                          flexShrink: 0
                        }}>
                          <EmailIcon fontSize="small" />
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography 
                            variant="caption" 
                            color="text.secondary" 
                            sx={{ 
                              mb: 1, 
                              display: "block",
                              fontWeight: 600,
                              fontSize: "0.75rem",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px"
                            }}
                          >
                            Email Address
                          </Typography>
                          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography 
                              fontWeight={600} 
                              fontSize="1rem" 
                              sx={{ 
                                color: "#333",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                              }}
                            >
                              {user.email || "--"}
                            </Typography>
                            {user.email && (
                              <Tooltip title="Copy email">
                                <IconButton
                                  size="small"
                                  onClick={() => copyToClipboard(user.email, "Email copied!")}
                                  sx={{ color: "text.secondary", ml: 1 }}
                                >
                                  <FileCopyIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}
                          </Box>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>

                  {/* Location Section */}
                  <Grid xs={12} md={4}>
                    <Paper sx={{ 
                      p: 2.5, 
                      borderRadius: 2,
                      height: "100%",
                      backgroundColor: alpha("#667eea", 0.03),
                      border: "1px solid #e0e0e0",
                      transition: "all 0.2s",
                      "&:hover": {
                        backgroundColor: alpha("#667eea", 0.06),
                        transform: "translateY(-2px)"
                      }
                    }}>
                      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                        <Box sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 48,
                          height: 48,
                          borderRadius: "12px",
                          backgroundColor: "#667eea",
                          color: "white",
                          flexShrink: 0
                        }}>
                          <LocationOnIcon fontSize="small" />
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography 
                            variant="caption" 
                            color="text.secondary" 
                            sx={{ 
                              mb: 1, 
                              display: "block",
                              fontWeight: 600,
                              fontSize: "0.75rem",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px"
                            }}
                          >
                            Location
                          </Typography>
                          <Typography fontWeight={600} fontSize="1rem" sx={{ color: "#333" }}>
                            {user.location || "--"}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Paper>

          <Grid container spacing={3}>
            {/* Left Column - Vehicle Details & Insurance */}
            <Grid xs={12} md={7}>
              <Stack spacing={3}>
                {/* Vehicle Details */}
                <Paper sx={{ 
                  p: 3, 
                  borderRadius: 2,
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
                }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight={700} 
                    gutterBottom 
                    color="primary"
                    sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <DirectionsCar fontSize="small" />
                    Vehicle Details
                  </Typography>
                  
                  {user.vehicles?.filter(v => v.number?.trim()).length > 0 ? (
                    <Grid container spacing={2}>
                      {user.vehicles
                        .filter(v => v.number?.trim())
                        .map((vehicle, idx) => (
                          <Grid xs={12} sm={6} key={idx}>
                            <Paper
                              sx={{
                                p: 2.5,
                                borderRadius: 2,
                                backgroundColor: alpha("#667eea", 0.05),
                                height: "100%",
                                border: "1px solid #e0e0e0",
                                transition: "all 0.2s",
                                "&:hover": {
                                  transform: "translateY(-2px)",
                                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                                }
                              }}
                            >
                              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                <Box sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  width: 48,
                                  height: 48,
                                  borderRadius: "12px",
                                  backgroundColor: "#667eea",
                                  color: "white",
                                  flexShrink: 0
                                }}>
                                  {getVehicleIcon(vehicle.type)}
                                </Box>
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                  <Typography 
                                    variant="subtitle2" 
                                    fontWeight={700}
                                    sx={{ 
                                      mb: 0.5,
                                      color: "#333",
                                      fontSize: "0.9rem"
                                    }}
                                  >
                                    {(vehicle.type || "car").toUpperCase()}
                                  </Typography>
                                  <Typography 
                                    variant="body2" 
                                    color="text.secondary"
                                    sx={{ 
                                      fontFamily: "monospace",
                                      fontSize: "0.85rem"
                                    }}
                                  >
                                    {vehicle.number}
                                  </Typography>
                                </Box>
                              </Box>
                            </Paper>
                          </Grid>
                        ))}
                    </Grid>
                  ) : (
                    <Box sx={{ 
                      textAlign: "center", 
                      py: 4,
                      border: "1px dashed #ddd",
                      borderRadius: 2,
                      backgroundColor: alpha("#667eea", 0.02)
                    }}>
                      <DirectionsCar sx={{ 
                        fontSize: 48, 
                        color: "text.secondary", 
                        mb: 2, 
                        opacity: 0.5 
                      }} />
                      <Typography color="text.secondary">
                        No vehicles registered
                      </Typography>
                    </Box>
                  )}
                </Paper>

                {/* Insurance Information */}
                <Paper sx={{ 
                  p: 3, 
                  borderRadius: 2,
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
                }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight={700} 
                    gutterBottom 
                    color="primary"
                    sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <EventIcon fontSize="small" />
                    Insurance Information
                  </Typography>
                  
                  <Paper sx={{ 
                    p: 3, 
                    borderRadius: 2,
                    backgroundColor: getStatusColor(user.endDate, getUserStatus) === "success" 
                      ? alpha("#4caf50", 0.08)
                      : getStatusColor(user.endDate, getUserStatus) === "warning"
                      ? alpha("#ff9800", 0.08)
                      : getStatusColor(user.endDate, getUserStatus) === "error"
                      ? alpha("#f44336", 0.08)
                      : alpha("#667eea", 0.05),
                    borderLeft: `4px solid ${
                      getStatusColor(user.endDate, getUserStatus) === "success" ? "#4caf50" :
                      getStatusColor(user.endDate, getUserStatus) === "warning" ? "#ff9800" :
                      getStatusColor(user.endDate, getUserStatus) === "error" ? "#f44336" : "#667eea"
                    }`
                  }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                      <EventIcon sx={{ 
                        fontSize: 48,
                        color: getStatusColor(user.endDate, getUserStatus)
                      }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography 
                          variant="caption" 
                          color="text.secondary" 
                          display="block"
                          sx={{ 
                            mb: 1,
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px"
                          }}
                        >
                          Insurance End Date
                        </Typography>
                        <Typography 
                          variant="h6" 
                          fontWeight={700} 
                          sx={{ fontSize: "1.1rem", mb: 2 }}
                        >
                          {formatDate(user.endDate)}
                        </Typography>
                        <Chip
                          label={getStatusText(user.endDate, getUserStatus)}
                          color={getStatusColor(user.endDate, getUserStatus)}
                          sx={{ 
                            fontWeight: 600,
                            fontSize: "0.85rem",
                            height: "28px"
                          }}
                        />
                      </Box>
                    </Box>
                  </Paper>
                </Paper>
              </Stack>
            </Grid>

            {/* Right Column - Documents & Additional Info */}
            <Grid xs={12} md={5}>
              <Stack spacing={3}>
                {/* Documents Summary */}
                <Paper sx={{ 
                  p: 3, 
                  borderRadius: 2,
                  height: "100%",
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
                }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight={700} 
                    gutterBottom 
                    color="primary"
                    sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <DescriptionIcon fontSize="small" />
                    Documents Summary ({user.documents?.length || 0})
                  </Typography>
                  
                  {user.documents?.length > 0 ? (
                    <Box>
                      <List disablePadding>
                        {user.documents.slice(0, 4).map((file, idx) => (
                          <ListItem
                            key={idx}
                            sx={{
                              px: 0,
                              py: 2,
                              borderBottom: idx < Math.min(user.documents.length, 4) - 1 ? "1px solid #eee" : "none",
                              cursor: "pointer",
                              "&:hover": { 
                                backgroundColor: "action.hover",
                                borderRadius: "8px"
                              }
                            }}
                            onClick={() => handleFilePreview && handleFilePreview(file)}
                          >
                            <ListItemIcon sx={{ minWidth: 40 }}>
                              <Box sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 36,
                                height: 36,
                                borderRadius: "8px",
                                backgroundColor: alpha("#667eea", 0.1),
                                color: "#667eea"
                              }}>
                                <DescriptionIcon fontSize="small" />
                              </Box>
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography 
                                  variant="body2" 
                                  fontWeight={600}
                                  sx={{ fontSize: "0.9rem" }}
                                >
                                  {file.name}
                                </Typography>
                              }
                              secondary={
                                <Typography 
                                  variant="caption" 
                                  color="text.secondary"
                                  sx={{ fontSize: "0.8rem" }}
                                >
                                  {file.type?.split('/')[1]?.toUpperCase()} • {formatFileSize(file.size)}
                                </Typography>
                              }
                            />
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="Download">
                                <IconButton
                                  size="small"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDownloadFile(file);
                                  }}
                                  sx={{ color: "text.secondary" }}
                                >
                                  <DownloadIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Preview">
                                <IconButton
                                  size="small"
                                  onClick={() => handleFilePreview && handleFilePreview(file)}
                                  sx={{ color: "text.secondary" }}
                                >
                                  <DescriptionIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </ListItem>
                        ))}
                      </List>
                      
                      {user.documents?.length > 4 && (
                        <Typography 
                          variant="caption" 
                          color="text.secondary" 
                          sx={{ 
                            display: "block", 
                            mt: 2, 
                            textAlign: "center",
                            fontSize: "0.8rem"
                          }}
                        >
                          +{user.documents.length - 4} more documents
                        </Typography>
                      )}
                    </Box>
                  ) : (
                    <Box sx={{ 
                      textAlign: "center", 
                      py: 4,
                      border: "1px dashed #ddd",
                      borderRadius: 2,
                      backgroundColor: alpha("#667eea", 0.02)
                    }}>
                      <DescriptionIcon sx={{ 
                        fontSize: 48, 
                        color: "text.secondary", 
                        mb: 2, 
                        opacity: 0.5 
                      }} />
                      <Typography color="text.secondary">
                        No documents uploaded
                      </Typography>
                    </Box>
                  )}
                </Paper>

                {/* Additional Information */}
                <Paper sx={{ 
                  p: 3, 
                  borderRadius: 2,
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
                }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight={700} 
                    gutterBottom 
                    color="primary"
                    sx={{ mb: 2 }}
                  >
                    Additional Information
                  </Typography>
                  
                  <Table size="small">
                    <TableBody>
                      <TableRow>
                        <TableCell 
                          sx={{ 
                            fontWeight: 600, 
                            border: "none", 
                            py: 1.5,
                            color: "text.secondary",
                            fontSize: "0.9rem",
                            width: "50%"
                          }}
                        >
                          Customer ID
                        </TableCell>
                        <TableCell 
                          sx={{ 
                            border: "none", 
                            py: 1.5,
                            fontWeight: 500,
                            fontSize: "0.9rem"
                          }}
                        >
                          {user.id || "--"}
                        </TableCell>
                      </TableRow>
                      <TableRow sx={{ backgroundColor: alpha("#667eea", 0.03) }}>
                        <TableCell 
                          sx={{ 
                            fontWeight: 600, 
                            border: "none", 
                            py: 1.5,
                            color: "text.secondary",
                            fontSize: "0.9rem"
                          }}
                        >
                          Registration Date
                        </TableCell>
                        <TableCell 
                          sx={{ 
                            border: "none", 
                            py: 1.5,
                            fontWeight: 500,
                            fontSize: "0.9rem"
                          }}
                        >
                          {user.registrationDate || "Not Available"}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell 
                          sx={{ 
                            fontWeight: 600, 
                            border: "none", 
                            py: 1.5,
                            color: "text.secondary",
                            fontSize: "0.9rem"
                          }}
                        >
                          Last Updated
                        </TableCell>
                        <TableCell 
                          sx={{ 
                            border: "none", 
                            py: 1.5,
                            fontWeight: 500,
                            fontSize: "0.9rem"
                          }}
                        >
                          {user.lastUpdated || "Not Available"}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Paper>
              </Stack>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ 
          px: 3, 
          py: 2, 
          borderTop: "1px solid #e0e0e0", 
          gap: 2,
          backgroundColor: "#f9f9f9"
        }}>
          <Button 
            onClick={onClose} 
            variant="outlined" 
            color="inherit"
            sx={{ 
              borderRadius: "8px",
              px: 3,
              textTransform: "none",
              fontWeight: 500
            }}
          >
            Close
          </Button>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => {
              if (handleEditUser) {
                handleEditUser(user);
                onClose();
              }
            }}
            sx={{ 
              px: 4,
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 500,
              backgroundColor: "#667eea",
              "&:hover": {
                backgroundColor: "#5a67d8"
              }
            }}
          >
            Edit Customer
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}