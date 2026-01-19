// ⭐⭐⭐ FULL UPDATED CODE — 2 STEP REGISTRATION ⭐⭐⭐

import React, { useState } from "react";
import {
  Avatar, Box, Button, Card, CardContent, Grid, IconButton,
  InputAdornment, List, ListItem, ListItemIcon, ListItemText,
  TextField, Typography, Table, TableBody, TableCell, TableHead,
  TableRow, TableContainer, Chip, Pagination, Switch, Stepper,
  Step, StepLabel, Paper, Drawer
} from "@mui/material";

import {
  Menu as MenuIcon, Close as CloseIcon, Dashboard as DashboardIcon,
  PersonAdd as PersonAddIcon, People as PeopleIcon, Person as PersonIcon,
  Search as SearchIcon, CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon, Email as EmailIcon, Phone as PhoneIcon,
  LocationOn as LocationOnIcon, Description as DescriptionIcon,
  ArrowBack as ArrowBackIcon, ArrowForward as ArrowForwardIcon,
  Verified as VerifiedIcon
} from "@mui/icons-material";

import { styled, alpha } from "@mui/material/styles";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logoo.png";
import dash from "../assets/dash_1.png";

/* ============================= */
/* STYLES */
/* ============================= */

const drawerWidth = 280;

const Main = styled("main")(() => ({
  flexGrow: 1,
  padding: 20,
  margin: "0 auto",
}));

const StyledDrawer = styled(Drawer)(() => ({
  "& .MuiDrawer-paper": {
    width: drawerWidth,
    background: "transparent",
    border: "none",
    boxShadow: "10px 0 30px rgba(0, 0, 0, 0.3)",
  },
}));

const StyledCard = styled(Card)(() => ({
  borderRadius: 20,
  boxShadow: "0 20px 60px rgba(102, 126, 234, 0.15)",
  background: "rgba(255, 255, 255, 0.9)",
  backdropFilter: "blur(10px)",
}));

const AnimatedUploadZone = styled(Box)(({ theme }) => ({
  border: "2px dashed #667eea",
  borderRadius: 14,
  padding: "28px 20px",
  textAlign: "center",
  cursor: "pointer",
  background: alpha("#667eea", 0.06),
  transition: "all 0.3s ease",
  "&:hover": {
    background: alpha("#667eea", 0.12),
    borderColor: "#764ba2",
    transform: "translateY(-2px)",
  }
}));

const AnimatedFormField = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 10
  }
}));

const ClickableBox = styled(Box)(() => ({
  cursor: "pointer",
  "&:hover": {
    opacity: 0.8,
  }
}));

/* ============================= */
/* SAMPLE USERS */
/* ============================= */

const initialUsers = [
  { id: 1, name: "John Doe", phone: "+91 9876543210", location: "Delhi", email: "john@email.com", status: "Active", documents: [] },
  { id: 2, name: "Emma Watson", phone: "+91 9822334455", location: "Chennai", email: "emma@email.com", status: "Inactive", documents: [] },
];

export default function AdminDashboard() {

  /* ============================= */
  /* STATE */
  /* ============================= */

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");

  const [users, setUsers] = useState(initialUsers);

  const [formData, setFormData] = useState({
    id: null,
    name: "",
    phone: "",
    location: "",
    email: "",
    files: []
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const [page, setPage] = useState(0);
  const rowsPerPage = 5;

  const toggleDrawer = () => setDrawerOpen(p => !p);

  /* ============================= */
  /* FORM HANDLERS */
  /* ============================= */

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileUpload = e => {
    const files = Array.from(e.target.files);
    const valid = files.filter(f => f.size <= 5 * 1024 * 1024);

    setFormData(prev => ({
      ...prev,
      files: [...prev.files, ...valid].slice(0, 5)
    }));
  };

  const removeFile = index =>
    setFormData(p => ({ ...p, files: p.files.filter((_, i) => i !== index) }));

  /* ============================= */
  /* SAVE USER */
  /* ============================= */

  const handleSubmit = () => {
    const userData = {
      ...formData,
      documents: formData.files.map(f => f.name)
    };

    if (isEditMode) {
      setUsers(users.map(u => u.id === formData.id ? userData : u));
      setIsEditMode(false);
    } else {
      setUsers([{ ...userData, id: users.length + 1 }, ...users]);
    }

    setFormData({
      id: null, name: "", phone: "", location: "", email: "", files: []
    });

    setActiveStep(0);
    setActiveSection("users");
  };

  const handleEditUser = user => {
    setFormData({ ...user, files: [] });
    setIsEditMode(true);
    setActiveSection("registration");
  };

  const handleDeleteUser = id => {
    if (window.confirm("Delete this user?")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleStatusToggle = id =>
    setUsers(prev =>
      prev.map(u =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" }
          : u
      )
    );

  /* ============================= */
  /* FILTER USERS */
  /* ============================= */

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  /* ============================= */
  /* DASHBOARD USER COUNTS */
  /* ============================= */

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === "Active").length;
  const inactiveUsers = users.filter(u => u.status !== "Active").length;

  /* ============================= */
  /* MENU */
  /* ============================= */

  const menuItems = [
    { label: "Dashboard", section: "dashboard", icon: <DashboardIcon /> },
    { label: "User Registration", section: "registration", icon: <PersonAddIcon /> },
    { label: "All Users", section: "users", icon: <PeopleIcon /> },
  ];

  /* ============================= */
  /* ⭐ NEW — 2 STEP FORM */
  /* ============================= */

  const steps = ["User Details & Upload", "Review & Submit"];

  const getStepContent = (step) => {

    /* STEP-1  → Personal Info + Upload */
    if (step === 0)
      return (
        <Grid container spacing={3}>
          {/* Personal Info - 2x2 Grid */}
          <Grid item xs={12}>
            <Box sx={{ p: 2.5, borderRadius: 3, border: "1px solid #e5e7eb", background: "#f9fafb" }}>
              <Typography fontWeight={700} mb={2}>Personal Information</Typography>
              
              <Grid container spacing={2}>
                {/* Row 1: Name & Phone */}
                <Grid item xs={12} md={6}>
                  <AnimatedFormField
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    fullWidth
                    InputProps={{ 
                      startAdornment: <InputAdornment position="start"><PersonIcon /></InputAdornment>,
                      sx: { cursor: "pointer" }
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <AnimatedFormField
                    label="Mobile Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    fullWidth
                    InputProps={{ 
                      startAdornment: <InputAdornment position="start"><PhoneIcon /></InputAdornment>,
                      sx: { cursor: "pointer" }
                    }}
                  />
                </Grid>

                {/* Row 2: Location & Email */}
                <Grid item xs={12} md={6}>
                  <AnimatedFormField
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    fullWidth
                    InputProps={{ 
                      startAdornment: <InputAdornment position="start"><LocationOnIcon /></InputAdornment>,
                      sx: { cursor: "pointer" }
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <AnimatedFormField
                    label="Email (Optional)"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    fullWidth
                    InputProps={{ 
                      startAdornment: <InputAdornment position="start"><EmailIcon /></InputAdornment>,
                      sx: { cursor: "pointer" }
                    }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Upload Section - Full Width */}
          <Grid item xs={12}>
            <AnimatedUploadZone onClick={() => document.getElementById('fileUpload').click()}>
              <CloudUploadIcon sx={{ fontSize: 50, color: "#667eea", mb: 1 }} />

              <Typography fontWeight={700}>Upload Documents</Typography>
              <Typography variant="body2" color="text.secondary">
                Max 5 files • up to 5MB
              </Typography>

              <input id="fileUpload" hidden multiple type="file" onChange={handleFileUpload} />
            </AnimatedUploadZone>

            {formData.files.length > 0 && (
              <Box sx={{ mt: 2 }}>
                {formData.files.map((f, i) => (
                  <Paper key={i} sx={{ 
                    p: 1.5, 
                    mb: 1, 
                    display: "flex", 
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    "&:hover": {
                      backgroundColor: alpha("#667eea", 0.04)
                    }
                  }}>
                    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                      <DescriptionIcon color="primary" />
                      <Typography>{f.name}</Typography>
                    </Box>
                    <IconButton 
                      onClick={() => removeFile(i)} 
                      color="error"
                      sx={{ cursor: "pointer" }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Paper>
                ))}
              </Box>
            )}
          </Grid>
        </Grid>
      );

    /* STEP-2 → Review */
    return (
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 3, cursor: "pointer", "&:hover": { boxShadow: 3 } }}>
            <Typography fontWeight={700}>User Details</Typography>
            <Box sx={{ mt: 2 }}>
              <Typography>Name: {formData.name}</Typography>
              <Typography>Phone: {formData.phone}</Typography>
              <Typography>Location: {formData.location}</Typography>
              <Typography>Email: {formData.email || "Not Provided"}</Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 3, cursor: "pointer", "&:hover": { boxShadow: 3 } }}>
            <Typography fontWeight={700}>Documents</Typography>

            {formData.files.length ? (
              formData.files.map((f, i) => (
                <Typography key={i} sx={{ mt: 1, cursor: "pointer" }}>✔ {f.name}</Typography>
              ))
            ) : (
              <Typography sx={{ cursor: "pointer" }}>No files uploaded</Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    );
  };

  /* ============================= */
  /* UI RENDER */
  /* ============================= */

  return (
    <Box sx={{
      display: "flex",
      minHeight: "100vh",
      backgroundImage: `url(${dash})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: "fixed"
    }}>

      {/* TOP BAR - MENU ICON LEFT, BRAND NAME, LOGO RIGHT */}
      <Box sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 25px",
        zIndex: 1000,
        background: "rgba(255, 255, 255, 0.95)",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        {/* LEFT SIDE: MENU ICON & BRAND NAME */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton onClick={toggleDrawer} sx={{ cursor: "pointer" }}>
            {drawerOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
          
          <ClickableBox 
            onClick={() => setActiveSection("dashboard")}
            sx={{ display: "flex", alignItems: "center" }}
          >
            <Typography 
              variant="h6" 
              fontWeight={700} 
              color="#667eea"
              sx={{ 
                cursor: "pointer",
                "&:hover": {
                  color: "#764ba2"
                }
              }}
            >
              GateWay Insurance
            </Typography>
          </ClickableBox>
        </Box>

        {/* RIGHT SIDE: LOGO */}
        <Box
          component="img"
          src={logo}
          alt="App Logo"
          sx={{
            height: 50,
            borderRadius: 2,
            objectFit: "contain",
            cursor: "pointer",
            "&:hover": {
              opacity: 0.8
            }
          }}
          onClick={() => setActiveSection("dashboard")}
        />
      </Box>

      {/* SIDEBAR DRAWER */}
      <StyledDrawer variant="temporary" open={drawerOpen} onClose={toggleDrawer}>
        <Box sx={{
          height: '100%',
          background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Sidebar Header */}
          <Box sx={{
            p: 3,
            background: 'rgba(255, 255, 255, 0.05)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              mb: 2
            }}>
              <Avatar
                sx={{
                  width: 50,
                  height: 50,
                  bgcolor: 'rgba(102, 126, 234, 0.9)',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                  cursor: "pointer"
                }}
              >
                A
              </Avatar>
              <Box>
                <Typography fontWeight={700} fontSize={16}>Admin User</Typography>
                <Typography fontSize={12} color="rgba(255, 255, 255, 0.7)">
                  Administrator
                </Typography>
              </Box>
            </Box>

            <Typography
              align="center"
              sx={{
                fontSize: 12,
                color: 'rgba(255, 255, 255, 0.7)',
                background: 'rgba(255, 255, 255, 0.1)',
                py: 0.5,
                borderRadius: 1,
                cursor: "pointer"
              }}
            >
              Last login: Today
            </Typography>
          </Box>

          {/* Navigation Menu */}
          <Box sx={{ p: 2, flex: 1 }}>
            <Typography
              sx={{
                fontSize: 12,
                color: 'rgba(255, 255, 255, 0.5)',
                textTransform: 'uppercase',
                letterSpacing: 1,
                mb: 1,
                pl: 2
              }}
            >
              Navigation
            </Typography>

            <List sx={{ mt: 1 }}>
              {menuItems.map((m, index) => (
                <ListItem
                  key={m.section}
                  button
                  onClick={() => {
                    setActiveSection(m.section);
                    setDrawerOpen(false);
                  }}
                  sx={{
                    mb: 0.5,
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    background: activeSection === m.section
                      ? 'rgba(102, 126, 234, 0.2)'
                      : 'transparent',
                    borderLeft: activeSection === m.section
                      ? '4px solid #667eea'
                      : '4px solid transparent',
                    cursor: "pointer",
                    '&:hover': {
                      background: 'rgba(102, 126, 234, 0.1)',
                      transform: 'translateX(5px)'
                    }
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: activeSection === m.section ? '#667eea' : 'rgba(255, 255, 255, 0.7)',
                      minWidth: 40,
                      cursor: "pointer"
                    }}
                  >
                    {m.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={m.label}
                    primaryTypographyProps={{
                      fontWeight: activeSection === m.section ? 600 : 400,
                      fontSize: 14,
                      cursor: "pointer"
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Box>

          {/* Sidebar Footer */}
          <Box sx={{
            p: 2,
            mt: 'auto',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(0, 0, 0, 0.2)'
          }}>
            <Button
              variant="outlined"
              size="small"
              fullWidth
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                borderRadius: 2,
                cursor: "pointer",
                '&:hover': {
                  borderColor: '#667eea',
                  color: '#667eea'
                }
              }}
              onClick={() => {
                console.log('Logout clicked');
                setDrawerOpen(false);
              }}
            >
              Logout
            </Button>

            <Typography
              align="center"
              sx={{
                fontSize: 10,
                color: 'rgba(255, 255, 255, 0.4)',
                mt: 1,
                cursor: "pointer"
              }}
            >
              v1.0.0 • Admin Dashboard
            </Typography>
          </Box>
        </Box>
      </StyledDrawer>

      {/* MAIN CONTENT */}
      <Main>
        {/* SPACER FOR FIXED TOP BAR */}
        <Box sx={{ height: 80 }} />

        <AnimatePresence mode="wait">

          {/* ⭐ DASHBOARD - FULL WIDTH */}
          {activeSection === "dashboard" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* COUNT ITEMS SECTION */}
              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} md={4}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      p: 2.5,
                      background: "rgba(255, 255, 255, 0.85)",
                      backdropFilter: "blur(10px)",
                      boxShadow: "0 8px 32px rgba(102, 126, 234, 0.2)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0 12px 40px rgba(102, 126, 234, 0.3)"
                      }
                    }}
                  >
                    <Typography fontSize={14} color="text.secondary">Total Users</Typography>
                    <Typography variant="h3" fontWeight={800} color="#667eea">
                      {totalUsers}
                    </Typography>
                  </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      p: 2.5,
                      background: "rgba(255, 255, 255, 0.85)",
                      backdropFilter: "blur(10px)",
                      boxShadow: "0 8px 32px rgba(76, 175, 80, 0.2)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0 12px 40px rgba(76, 175, 80, 0.3)"
                      }
                    }}
                  >
                    <Typography fontSize={14} color="text.secondary">Active Users</Typography>
                    <Typography variant="h3" fontWeight={800} color="#4CAF50">
                      {activeUsers}
                    </Typography>
                  </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      p: 2.5,
                      background: "rgba(255, 255, 255, 0.85)",
                      backdropFilter: "blur(10px)",
                      boxShadow: "0 8px 32px rgba(255, 152, 0, 0.2)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0 12px 40px rgba(255, 152, 0, 0.3)"
                      }
                    }}
                  >
                    <Typography fontSize={14} color="text.secondary">Inactive Users</Typography>
                    <Typography variant="h3" fontWeight={800} color="#FF9800">
                      {inactiveUsers}
                    </Typography>
                  </Card>
                </Grid>
              </Grid>

              {/* DASHBOARD CONTENT - FULL WIDTH */}
              <Box sx={{ width: "100%" }}>
                <Card sx={{ 
                  background: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(10px)",
                  borderRadius: 3,
                  p: 4,
                  mb: 3
                }}>
                  <Typography variant="h4" fontWeight={700} gutterBottom color="#667eea">
                    Dashboard Overview
                  </Typography>

                  <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 3 }}>
                    Welcome to the GateWay Insurance Admin Dashboard. Manage your users, view statistics, 
                    and perform administrative tasks efficiently.
                  </Typography>

                  <Button
                    variant="contained"
                    sx={{
                      borderRadius: 2,
                      background: "linear-gradient(135deg,#667eea,#764ba2)",
                      cursor: "pointer",
                      '&:hover': {
                        background: "linear-gradient(135deg,#5a6fd8,#6a3f9a)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 20px rgba(102, 126, 234, 0.4)"
                      }
                    }}
                    onClick={() => setActiveSection("registration")}
                  >
                    Register New User
                  </Button>
                </Card>
              </Box>
            </motion.div>
          )}


          {/* ⭐ REGISTRATION (2 STEP FORM) */}
          {activeSection === "registration" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <StyledCard>
                <CardContent>

                  <Typography variant="h4" fontWeight={700} mb={2} color="#667eea">
                    {isEditMode ? "Update User" : "Register New User"}
                  </Typography>

                  <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
                    {steps.map(label => (
                      <Step key={label}><StepLabel>{label}</StepLabel></Step>
                    ))}
                  </Stepper>

                  {getStepContent(activeStep)}

                  <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
                    <Button 
                      disabled={activeStep === 0} 
                      onClick={() => setActiveStep(p => p - 1)} 
                      startIcon={<ArrowBackIcon />}
                      sx={{ cursor: activeStep === 0 ? "default" : "pointer" }}
                    >
                      Back
                    </Button>

                    {activeStep === 1 ? (
                      <Button 
                        variant="contained" 
                        startIcon={<VerifiedIcon />} 
                        onClick={handleSubmit}
                        sx={{ cursor: "pointer" }}
                      >
                        {isEditMode ? "Update User" : "Register User"}
                      </Button>
                    ) : (
                      <Button 
                        variant="contained" 
                        endIcon={<ArrowForwardIcon />} 
                        onClick={() => setActiveStep(p => p + 1)}
                        sx={{ cursor: "pointer" }}
                      >
                        Next
                      </Button>
                    )}
                  </Box>

                </CardContent>
              </StyledCard>
            </motion.div>
          )}

          {/* ⭐ ALL USERS LIST */}
          {activeSection === "users" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <StyledCard>
                <CardContent>

                  {/* Header */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 2,
                      flexWrap: "wrap",
                      gap: 2
                    }}
                  >
                    <Typography variant="h5" fontWeight={700} color="#667eea">
                      All Users
                    </Typography>

                    <TextField
                      placeholder="Search users…"
                      size="small"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon />
                          </InputAdornment>
                        ),
                        sx: { cursor: "pointer" }
                      }}
                      sx={{ cursor: "pointer" }}
                    />
                  </Box>

                  {/* Table */}
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          {["S.No", "Name", "Phone", "Location", "Email", "Status", "Actions"].map((header) => (
                            <TableCell key={header} sx={{ fontWeight: 700, cursor: "pointer" }}>
                              {header}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>

                      <TableBody>
                        {currentUsers.map((u, i) => (
                          <TableRow key={u.id} hover sx={{ cursor: "pointer" }}>

                            <TableCell>{i + 1 + page * rowsPerPage}</TableCell>

                            {/* Name + Avatar */}
                            <TableCell>
                              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Avatar sx={{ bgcolor: "#667eea", cursor: "pointer" }}>
                                  {u.name.charAt(0)}
                                </Avatar>
                                <Typography sx={{ cursor: "pointer" }}>{u.name}</Typography>
                              </Box>
                            </TableCell>

                            <TableCell sx={{ cursor: "pointer" }}>{u.phone}</TableCell>
                            <TableCell sx={{ cursor: "pointer" }}>{u.location}</TableCell>

                            <TableCell
                              sx={{
                                maxWidth: 200,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                cursor: "pointer"
                              }}
                            >
                              {u.email}
                            </TableCell>

                            {/* Status Toggle */}
                            <TableCell>
                              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Switch
                                  checked={u.status === "Active"}
                                  onChange={() => handleStatusToggle(u.id)}
                                  color="success"
                                  size="small"
                                  sx={{ cursor: "pointer" }}
                                />

                                <Chip
                                  label={u.status}
                                  color={u.status === "Active" ? "success" : "warning"}
                                  variant="outlined"
                                  size="small"
                                  sx={{
                                    fontWeight: 600,
                                    minWidth: 80,
                                    textAlign: "center",
                                    cursor: "pointer"
                                  }}
                                />
                              </Box>
                            </TableCell>

                            {/* Actions */}
                            <TableCell align="center">
                              <Button
                                size="small"
                                onClick={() => handleEditUser(u)}
                                sx={{ cursor: "pointer" }}
                              >
                                Edit
                              </Button>

                              <Button
                                size="small"
                                color="error"
                                onClick={() => handleDeleteUser(u.id)}
                                sx={{ cursor: "pointer" }}
                              >
                                Delete
                              </Button>
                            </TableCell>

                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {/* Pagination */}
                  <Pagination
                    sx={{ mt: 2, '& .MuiPaginationItem-root': { cursor: "pointer" } }}
                    page={page + 1}
                    count={Math.ceil(filteredUsers.length / rowsPerPage)}
                    onChange={(e, v) => setPage(v - 1)}
                  />

                </CardContent>
              </StyledCard>
            </motion.div>
          )}

        </AnimatePresence>
      </Main>

      {/* FOOTER - COPYRIGHT */}
      <Box sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(10px)",
        padding: "10px 20px",
        textAlign: "center",
        borderTop: "1px solid rgba(102, 126, 234, 0.2)",
        zIndex: 100
      }}>
        <Typography variant="body2" color="text.secondary" sx={{ cursor: "pointer" }}>
          © {new Date().getFullYear()} GateWay Insurance Admin Dashboard. All rights reserved.
        </Typography>
      </Box>

      {/* Bottom spacer for footer */}
      <Box sx={{ height: 50 }} />
    </Box>
  );
}