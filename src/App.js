import React, { useState, useEffect } from "react";
import {
  Box, CssBaseline, ThemeProvider, createTheme,
  GlobalStyles
} from "@mui/material";

// Components
import AppBarTop from "./components/AppBar";
import Sidebar from "./components/SideBar";
import CustomerRegistration from "./components/CustomerRegistration";
import CustomerDetails from "./components/CustomerDetails";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";

import {
  getAllCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  uploadCustomerFile
} from "./services/customerApi";


const theme = createTheme({
  palette: {
    primary: {
      main: "#667eea",
      light: "#a3b1ff",
      dark: "#5a67d8",
    },
    secondary: {
      main: "#764ba2",
    },
    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 12,
  },
});

const initialFormData = {
  id: null,
  name: "",
  phone: "",
  location: "",
  email: "",
  vehicles: [{ type: "car", number: "" }],
  endDate: "",
  files: []
};

function App() {
  // State Management
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchColumn, setSearchColumn] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedUserType, setLoggedUserType] = useState(null);
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;
  const [userName, setUserName] = useState("");


  //Login
  const handleLoginSuccess = () => {
    localStorage.setItem("lastLoginTime", new Date().toISOString());
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Toggle Sidebar
  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  // Handle User Submission
  const handleSubmitUser = async (userData, files = []) => {
    try {
      let savedCustomer;

      // 1️⃣ Create or update customer
      if (userData.id) {
        savedCustomer = await updateCustomer(userData.id, userData);
      } else {
        savedCustomer = await createCustomer(userData);
      }

      // 2️⃣ Upload files (REAL File objects)
      for (const file of files) {
        if (file instanceof File) {
          await uploadCustomerFile(savedCustomer.id, file);
        }
      }

      // 3️⃣ Update state
      setUsers(prev => {
        const exists = prev.some(u => u.id === savedCustomer.id);
        return exists
          ? prev.map(u => (u.id === savedCustomer.id ? savedCustomer : u))
          : [savedCustomer, ...prev];
      });

      // 4️⃣ Navigate
      setActiveSection("users");

    } catch (err) {
      console.error("Upload failed", err);
      alert("File upload failed");
    }
  };


  //fetch user in db
  useEffect(() => {
    const token = localStorage.getItem("token");
     fetchCustomers();
     console.log(token)
  }, [activeSection]);

  const fetchCustomers = async () => {
    try {
      const data = await getAllCustomers();
      setUsers(data);
    } catch (err) {
      console.error("Error loading customers", err);
    }
  };



  // Handle Edit User
  const handleEditUser = (user) => {
    // Ensure vehicles have proper structure when editing
    const vehicles = Array.isArray(user.vehicles)
      ? user.vehicles.map(v => {
        if (typeof v === 'string') {
          return { type: 'car', number: v };
        }
        return v;
      })
      : [{ type: 'car', number: '' }];

    setFormData({
      ...user,
      vehicles: vehicles,
      files: user.documents ? user.documents.map(doc => ({
        name: doc.name,
        url: doc.url,
        size: doc.size,
        type: doc.type
      })) : []
    });

    setIsEditing(true);
    setActiveSection("registration");
    setActiveStep(0);
  };

  // Handle Delete User
  const handleDeleteUser = async (id) => {
    try {
      await deleteCustomer(id);
      await fetchCustomers();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };


  // Handle File Preview
  const handleFilePreview = (file) => {
    if (file.type?.startsWith("image")) {
      // For images, we could open a preview modal
      window.open(file.url, "_blank");
    } else if (file.type === "application/pdf") {
      // Open PDF in new tab
      window.open(file.url, "_blank");
    } else {
      // For other files, try to open in new tab
      window.open(file.url, "_blank");
    }
  };

  // Handle Form Field Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle Vehicle Changes
  const handleVehicleChange = (index, value) => {
    const updatedVehicles = [...formData.vehicles];
    updatedVehicles[index] = {
      ...updatedVehicles[index],
      number: value
    };
    setFormData(prev => ({
      ...prev,
      vehicles: updatedVehicles
    }));
  };

  // Add Vehicle Field
  const addVehicleField = () => {
    if (formData.vehicles.length < 5) {
      setFormData(prev => ({
        ...prev,
        vehicles: [...prev.vehicles, { type: "car", number: "" }]
      }));
    }
  };

  // Remove Vehicle Field
  const removeVehicleField = (index) => {
    if (formData.vehicles.length > 1) {
      setFormData(prev => ({
        ...prev,
        vehicles: prev.vehicles.filter((_, i) => i !== index)
      }));
    }
  };

  // Handle File Upload
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = [...formData.files, ...files].slice(0, 10);
    setFormData(prev => ({
      ...prev,
      files: newFiles
    }));
  };

  // Remove File
  const removeFile = (index) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  // Get User Status
  const getUserStatus = (endDate) => {
    if (!endDate) return "No Date";
    const end = new Date(endDate);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Expired";
    if (diffDays <= 30) return "Expiring Soon";
    return "Active";
  };

  // Filter Users
  const filteredUsers = users.filter(user => {
    if (!searchTerm) return true;

    const term = searchTerm.toLowerCase();

    if (searchColumn === "all") {
      return (
        (user.name && user.name.toLowerCase().includes(term)) ||
        (user.phone && user.phone.includes(term)) ||
        (user.location && user.location.toLowerCase().includes(term)) ||
        (user.email && user.email.toLowerCase().includes(term)) ||
        (user.vehicles && user.vehicles.some(v =>
          v.number && v.number.toLowerCase().includes(term)
        ))
      );
    }

    switch (searchColumn) {
      case "name":
        return user.name && user.name.toLowerCase().includes(term);
      case "phone":
        return user.phone && user.phone.includes(term);
      case "location":
        return user.location && user.location.toLowerCase().includes(term);
      case "email":
        return user.email && user.email.toLowerCase().includes(term);
      case "vehicleNumber":
        return user.vehicles && user.vehicles.some(v =>
          v.number && v.number.toLowerCase().includes(term)
        );
      default:
        return true;
    }
  });

  // Get current page users
  const currentUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // Reset form when switching to registration
  useEffect(() => {
    if (activeSection === "registration" && !isEditing) {
      setFormData(initialFormData);
      setActiveStep(0);
    }
  }, [activeSection, isEditing]);

  // Render Active Section
  const renderActiveSection = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <Dashboard
            totalUsers={users.length}
            setActiveSection={setActiveSection}
            users={users} // Add this line
          />
        );
      case "registration":
        return (
          <CustomerRegistration
            formData={formData}
            setFormData={setFormData}
            handleChange={handleChange}
            handleVehicleChange={handleVehicleChange}
            addVehicleField={addVehicleField}
            removeVehicleField={removeVehicleField}
            handleFileUpload={handleFileUpload}
            removeFile={removeFile}
            isEditing={isEditing}
            activeStep={activeStep}
            setActiveStep={setActiveStep}
            onSubmitUser={handleSubmitUser}
          />
        );
      case "users":
        return (
          <CustomerDetails
            users={users}
            currentUsers={currentUsers}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            page={page}
            setPage={setPage}
            rowsPerPage={rowsPerPage}
            filteredUsers={filteredUsers}
            handleEditUser={handleEditUser}
            handleDeleteUser={handleDeleteUser}
            handleFilePreview={handleFilePreview}
            searchColumn={searchColumn}
            setSearchColumn={setSearchColumn}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            getUserStatus={getUserStatus}
            setActiveSection={setActiveSection}
          />
        );
      default:
        return (
          <Dashboard
            totalUsers={users.length}
            setActiveSection={setActiveSection}
          />
        );
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} setUserName={setUserName}/>;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          body: {
            margin: 0,
            padding: 0,
            backgroundColor: "#f8fafc",
            overflowX: "hidden"
          },
          "*": {
            boxSizing: "border-box"
          }
        }}
      />

      <Box sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column"
      }}>
        {/* AppBar - Always visible */}
        <AppBarTop
          drawerOpen={drawerOpen}
          toggleDrawer={toggleDrawer}
          setActiveSection={setActiveSection}
          userName={userName}
        />

        {/* Sidebar */}
        <Sidebar
          drawerOpen={drawerOpen}
          toggleDrawer={toggleDrawer}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          onLogout={handleLogout}
        />


        {/* Main Content Area */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            mt: 9, // AppBar spacing
            backgroundColor: "#f8fafc",
            minHeight: "calc(100vh - 72px)"
          }}
        >

          {/* Page Content */}
          <Box sx={{
            flex: 1,
            p: 0,
            pb: { xs: 5, sm: 6 } // Extra padding for footer
          }}>
            {renderActiveSection()}
          </Box>

          {/* Footer */}
          <Footer />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;