import React from "react";
import {
  Box, Grid, Card, CardContent, Typography,
  Paper, Stepper, Step, StepLabel,
  Button, IconButton, InputAdornment, TextField,
  Table, TableBody, TableRow, TableCell,
  alpha, Alert, Chip, MenuItem, Select, FormControl, InputLabel
} from "@mui/material";

import {
  Person as PersonIcon, Phone as PhoneIcon,
  LocationOn as LocationOnIcon, Email as EmailIcon,
  CloudUpload as CloudUploadIcon, Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon, ArrowForward as ArrowForwardIcon,
  Verified as VerifiedIcon, Description as DescriptionIcon,
  DirectionsCar, TwoWheeler, LocalShipping, EventAvailable,
  Add as AddIcon, Remove as RemoveIcon
} from "@mui/icons-material";

import { styled } from "@mui/material/styles";

const AnimatedFormField = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 10,
    fontFamily: "'Poppins', sans-serif",
    "&:hover": {
      borderColor: "#667eea"
    }
  },
  "& .MuiInputLabel-root": {
    fontFamily: "'Poppins', sans-serif",
  },
  "& .MuiFormHelperText-root": {
    fontFamily: "'Poppins', sans-serif",
  }
}));

const UploadZone = styled(Box)(() => ({
  border: "2px dashed #667eea",
  borderRadius: 14,
  padding: 25,
  textAlign: "center",
  cursor: "pointer",
  backgroundColor: alpha("#667eea", 0.03),
  transition: "all 0.3s ease",
  fontFamily: "'Poppins', sans-serif",
  "&:hover": {
    backgroundColor: alpha("#667eea", 0.08),
    borderColor: "#764ba2"
  }
}));

export default function CustomerRegistration({
  formData,
  setFormData,
  handleChange,
  handleVehicleChange,
  addVehicleField,
  removeVehicleField,
  selectVehicleSuggestion,
  vehiclePatterns = [],
  handleFileUpload,
  removeFile,
  isEditMode,
  activeStep,
  setActiveStep,
  onSubmitUser,
  validationErrors
}) {

  const steps = ["User Details & Upload", "Review & Submit"];

  const vehicleTypes = [
    { value: "car", label: "Car", icon: <DirectionsCar /> },
    { value: "bike", label: "Bike", icon: <TwoWheeler /> },
    { value: "truck", label: "Truck", icon: <LocalShipping /> }
  ];

  const handleFieldChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const phoneRegex = /^[0-9+\-\s()]*$/;
      if (!phoneRegex.test(value) && value !== "") {
        return;
      }
    }

    if (name.startsWith("vehicleType_")) {
      const index = parseInt(name.split("_")[1]);
      const updatedVehicles = [...formData.vehicles];
      updatedVehicles[index] = {
        ...updatedVehicles[index],
        type: value
      };
      setFormData(prev => ({
        ...prev,
        vehicles: updatedVehicles
      }));
      return;
    }

    if (name.startsWith("vehicleNumber_")) {
      const index = parseInt(name.split("_")[1]);
      const updatedVehicles = [...formData.vehicles];
      updatedVehicles[index] = {
        ...updatedVehicles[index],
        number: value
      };
      setFormData(prev => ({
        ...prev,
        vehicles: updatedVehicles
      }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddVehicleField = () => {
    setFormData(prev => ({
      ...prev,
      vehicles: [...prev.vehicles, { type: "car", number: "" }]
    }));
  };

  const handleRemoveVehicleField = (index) => {
    setFormData(prev => ({
      ...prev,
      vehicles: prev.vehicles.filter((_, i) => i !== index)
    }));
  };

  const handleVehicleTypeChange = (index, value) => {
    const updatedVehicles = [...formData.vehicles];
    updatedVehicles[index] = {
      ...updatedVehicles[index],
      type: value
    };
    setFormData(prev => ({
      ...prev,
      vehicles: updatedVehicles
    }));
  };

  const handleVehicleNumberChange = (index, value) => {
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

  const handleFileUploadWithValidation = (e) => {
    const files = Array.from(e.target.files);

    const validFiles = files.filter(file => {
      if (file.size > 5 * 1024 * 1024) {
        alert(`File ${file.name} exceeds 5MB limit`);
        return false;
      }

      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/gif',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];

      if (!allowedTypes.includes(file.type)) {
        alert(`File ${file.name} has unsupported format`);
        return false;
      }

      return true;
    });

    const newFiles = [...formData.files, ...validFiles].slice(0, 10);

    if (newFiles.length > 10) {
      alert("Maximum 10 files allowed");
      setFormData(prev => ({
        ...prev,
        files: newFiles.slice(0, 10)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        files: newFiles
      }));
    }

    e.target.value = "";
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.phone || !formData.location) {
      alert("Please fill in all required fields (Name, Phone, Location)");
      return;
    }

    // Process vehicles to ensure proper structure
    const processedVehicles = formData.vehicles
      .filter(v => {
        if (typeof v === 'string') {
          return v.trim() !== "";
        } else if (v && typeof v === 'object') {
          return v.number && typeof v.number === 'string' && v.number.trim() !== "";
        }
        return false;
      })
      .map(v => {
        if (typeof v === 'string') {
          return { type: 'car', number: v.trim() };
        } else if (v && typeof v === 'object') {
          return {
            type: v.type || 'car',
            number: v.number ? v.number.trim() : ''
          };
        }
        return { type: 'car', number: '' };
      });

    const userData = {
      ...formData,
      vehicles: processedVehicles,
      documents: formData.files.map(f => {
        if (f instanceof File) {
          return {
            name: f.name,
            url: URL.createObjectURL(f),
            type: f.type,
            size: f.size
          };
        }

        return {
          name: f.name,
          url: f.url,
          type: f.type,
          size: f.size
        };
      })
    };

    onSubmitUser(userData);

    // Reset with proper structure
    setFormData({
      id: null,
      name: "",
      phone: "",
      location: "",
      email: "",
      vehicles: [{ type: "car", number: "" }],
      endDate: "",
      files: []
    });

    setActiveStep(0);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " bytes";
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    else return (bytes / 1048576).toFixed(1) + " MB";
  };

  const getVehicleIcon = (type) => {
    switch ((type || "car")?.toLowerCase()) {
      case "bike": return <TwoWheeler />;
      case "truck": return <LocalShipping />;
      default: return <DirectionsCar />;
    }
  };

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, pt: 10, fontFamily: "'Poppins', sans-serif" }}>
      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" color="#667eea" fontWeight={700} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
            {isEditMode ? "Update Customer" : "Register New Customer"}
          </Typography>

          <Stepper activeStep={activeStep} sx={{ mt: 3, mb: 4, fontFamily: "'Poppins', sans-serif" }}>
            {steps.map(s => (
              <Step key={s}>
                <StepLabel sx={{ fontFamily: "'Poppins', sans-serif" }}>{s}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* STEP 1 — FORM */}
          {activeStep === 0 && (
            <Box>
              <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 3, pb: 2, borderBottom: "1px solid #eee" }}>
                  <PersonIcon color="primary" sx={{ mr: 2 }} />
                  <Typography variant="h6" fontWeight={600} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                    Customer Information
                  </Typography>
                </Box>

                {validationErrors && (
                  <Alert severity="error" sx={{ mb: 3, fontFamily: "'Poppins', sans-serif" }}>
                    {validationErrors}
                  </Alert>
                )}

                <Grid container spacing={3}>
                  {/* Row 1 */}
                  <Grid xs={12} md={6}>
                    <AnimatedFormField
                      label="Full Name *"
                      name="name"
                      value={formData.name}
                      onChange={handleFieldChange}
                      fullWidth
                      required
                      error={!formData.name && formData.name !== ""}
                      helperText={!formData.name && "Name is required"}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonIcon color="action" />
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>

                  <Grid xs={12} md={6}>
                    <AnimatedFormField
                      label="Mobile Number *"
                      name="phone"
                      value={formData.phone}
                      onChange={handleFieldChange}
                      fullWidth
                      required
                      error={!formData.phone && formData.phone !== ""}
                      helperText={!formData.phone && "Phone number is required"}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PhoneIcon color="action" />
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>

                  {/* Row 2 */}
                  <Grid xs={12} md={6}>
                    <AnimatedFormField
                      label="Location *"
                      name="location"
                      value={formData.location}
                      onChange={handleFieldChange}
                      fullWidth
                      required
                      error={!formData.location && formData.location !== ""}
                      helperText={!formData.location && "Location is required"}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LocationOnIcon color="action" />
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>

                  <Grid xs={12} md={6}>
                    <AnimatedFormField
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleFieldChange}
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailIcon color="action" />
                          </InputAdornment>
                        )
                      }}
                      helperText="Optional"
                    />
                  </Grid>

                  {/* Insurance End Date in new row */}
                  <Grid xs={12} md={6} pl={5}>
                    <AnimatedFormField
                      label="Insurance End Date"
                      name="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={handleFieldChange}
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EventAvailable color="action" />
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Vehicle Section and File Upload in ONE ROW */}
              <Grid container spacing={10}>
                {/* LEFT SIDE - Vehicle Section */}
                <Grid xs={12} md={6} ml={10}>
                  <Paper sx={{ p: 3, borderRadius: 2, height: "100%" }}>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                      <DirectionsCar color="primary" sx={{ mr: 2 }} />
                      <Typography variant="h6" fontWeight={600} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                        Vehicle Details
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography variant="body2" color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                        Add up to 5 vehicles
                      </Typography>
                      <Button
                        startIcon={<AddIcon />}
                        onClick={handleAddVehicleField}
                        disabled={formData.vehicles.length >= 5}
                        size="small"
                        variant="outlined"
                        sx={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        Add Vehicle ({formData.vehicles.length}/5)
                      </Button>
                    </Box>

                    {formData.vehicles.map((vehicle, index) => (
                      <Box key={index} sx={{ display: "flex", gap: 1, mb: 2, alignItems: "flex-start" }}>
                        {/* Vehicle Type Select */}
                        <FormControl sx={{ minWidth: 120 }}>
                          <InputLabel sx={{ fontFamily: "'Poppins', sans-serif" }}>Type</InputLabel>
                          <Select
                            label="Type"
                            value={vehicle.type || "car"}
                            onChange={(e) => handleVehicleTypeChange(index, e.target.value)}
                            sx={{ fontFamily: "'Poppins', sans-serif" }}
                            startAdornment={
                              <InputAdornment position="start" sx={{ mr: 1 }}>
                                {/* {getVehicleIcon(vehicle.type)} */}
                              </InputAdornment>
                            }
                          >
                            {vehicleTypes.map(type => (
                              <MenuItem 
                                key={type.value} 
                                value={type.value}
                                sx={{ fontFamily: "'Poppins', sans-serif" }}
                              >
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                  {type.icon}
                                  {type.label}
                                </Box>
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        {/* Vehicle Number Input */}
                        <AnimatedFormField
                          label={`Vehicle ${index + 1} Number`}
                          value={vehicle.number || ""}
                          onChange={(e) => handleVehicleNumberChange(index, e.target.value)}
                          fullWidth
                          placeholder="e.g., MH12AB1234"
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <DirectionsCar color="action" />
                              </InputAdornment>
                            )
                          }}
                        />

                        {formData.vehicles.length > 1 && (
                          <IconButton
                            color="error"
                            onClick={() => handleRemoveVehicleField(index)}
                            sx={{ height: 56 }}
                          >
                            <RemoveIcon />
                          </IconButton>
                        )}
                      </Box>
                    ))}
                  </Paper>
                </Grid>

                {/* RIGHT SIDE - File Upload Section */}
                <Grid xs={12} md={6}>
                  <Paper sx={{ p: 3, borderRadius: 2, height: "100%" }}>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                      <CloudUploadIcon color="primary" sx={{ mr: 2 }} />
                      <Typography variant="h6" fontWeight={600} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                        Upload Documents
                      </Typography>
                    </Box>

                    <UploadZone onClick={() => document.getElementById("fileUpload").click()}>
                      <CloudUploadIcon sx={{ fontSize: 48, color: "#667eea", mb: 2 }} />
                      <Typography variant="h6" gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
                        Click to upload or drag and drop
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                        Max 10 files • 5MB each • PDF, DOC, DOCX, JPG, PNG, GIF
                      </Typography>
                      <input
                        id="fileUpload"
                        hidden
                        type="file"
                        multiple
                        onChange={handleFileUploadWithValidation}
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,image/*"
                      />
                    </UploadZone>

                    {formData.files?.length > 0 && (
                      <Box sx={{ mt: 3 }}>
                        <Typography variant="subtitle2" fontWeight={600} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
                          Uploaded Files ({formData.files.length}/10)
                        </Typography>
                        {formData.files.map((file, index) => (
                          <Paper
                            key={index}
                            sx={{
                              p: 2,
                              mb: 1,
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              borderRadius: 1,
                              "&:hover": {
                                backgroundColor: alpha("#667eea", 0.03)
                              }
                            }}
                          >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                              <DescriptionIcon color="primary" />
                              <Box>
                                <Typography variant="body2" fontWeight={500} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                                  {file.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                                  {formatFileSize(file.size)}
                                </Typography>
                              </Box>
                            </Box>
                            <IconButton
                              color="error"
                              onClick={() => removeFile(index)}
                              size="small"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Paper>
                        ))}
                      </Box>
                    )}
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* STEP 2 — REVIEW */}
          {activeStep === 1 && (
            <Box>
              <Typography variant="h6" fontWeight={600} gutterBottom sx={{ mb: 3, fontFamily: "'Poppins', sans-serif" }}>
                Review Customer Details
              </Typography>

              <Grid container spacing={3}>
                {/* Left Column - Customer Details */}
                <Grid xs={12} md={6}>
                  <Paper sx={{ p: 3, borderRadius: 2, height: "100%" }}>
                    <Typography variant="h6" fontWeight={600} gutterBottom color="primary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                      Customer Information
                    </Typography>

                    <Table sx={{ mt: 2 }}>
                      <TableBody>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600, border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>Full Name</TableCell>
                          <TableCell sx={{ border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>{formData.name || "—"}</TableCell>
                        </TableRow>
                        <TableRow sx={{ backgroundColor: "action.hover" }}>
                          <TableCell sx={{ fontWeight: 600, border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>Mobile Number</TableCell>
                          <TableCell sx={{ border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>{formData.phone || "—"}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600, border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>Location</TableCell>
                          <TableCell sx={{ border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>{formData.location || "—"}</TableCell>
                        </TableRow>
                        <TableRow sx={{ backgroundColor: "action.hover" }}>
                          <TableCell sx={{ fontWeight: 600, border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>Email Address</TableCell>
                          <TableCell sx={{ border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>{formData.email || "—"}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600, border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>Vehicle Details</TableCell>
                          <TableCell sx={{ border: "none", py: 1.5, fontFamily: "'Poppins', sans-serif" }}>
                            {formData.vehicles.filter(v => v.number?.trim() !== "").length > 0 ? (
                              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                                {formData.vehicles
                                  .filter(v => v.number?.trim() !== "")
                                  .map((vehicle, idx) => {
                                    const vehicleType = vehicle.type || "car";
                                    return (
                                      <Box key={idx} sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1.5,
                                        p: 1,
                                        borderRadius: 1,
                                        backgroundColor: alpha("#667eea", 0.05)
                                      }}>
                                        {getVehicleIcon(vehicleType)}
                                        <Box>
                                          <Typography variant="body2" fontWeight={600} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                                            {vehicleType.toUpperCase()}
                                          </Typography>
                                          <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                                            {vehicle.number || ""}
                                          </Typography>
                                        </Box>
                                      </Box>
                                    );
                                  })}
                              </Box>
                            ) : "—"}
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </Paper>
                </Grid>

                {/* Right Column - Files */}
                <Grid xs={12} md={6}>
                  <Paper sx={{ p: 3, borderRadius: 2, height: "100%" }}>
                    <Typography variant="h6" fontWeight={600} gutterBottom color="primary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                      Uploaded Documents
                    </Typography>

                    {formData.files?.length > 0 ? (
                      <Box sx={{ mt: 2 }}>
                        {formData.files.map((file, index) => (
                          <Paper
                            key={index}
                            sx={{
                              p: 2,
                              mb: 1.5,
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              borderRadius: 1,
                              backgroundColor: alpha("#667eea", 0.03)
                            }}
                          >
                            <DescriptionIcon color="primary" />
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="body2" fontWeight={500} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                                {file.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                                {formatFileSize(file.size)} • {file.type}
                              </Typography>
                            </Box>
                          </Paper>
                        ))}
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 2, fontFamily: "'Poppins', sans-serif" }}>
                          Total: {formData.files.length} file(s)
                        </Typography>
                      </Box>
                    ) : (
                      <Box sx={{ textAlign: "center", py: 4 }}>
                        <DescriptionIcon sx={{ fontSize: 48, color: "text.secondary", mb: 2, opacity: 0.5 }} />
                        <Typography color="text.secondary" sx={{ fontFamily: "'Poppins', sans-serif" }}>
                          No files uploaded
                        </Typography>
                      </Box>
                    )}
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* BUTTONS */}
          <Box sx={{ mt: 4, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Button
              disabled={activeStep === 0}
              onClick={() => setActiveStep(p => p - 1)}
              startIcon={<ArrowBackIcon />}
              variant="outlined"
              sx={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Back
            </Button>

            {activeStep === 1 ? (
              <Button
                variant="contained"
                startIcon={<VerifiedIcon />}
                onClick={handleSubmit}
                size="large"
                sx={{ px: 4, fontFamily: "'Poppins', sans-serif" }}
              >
                {isEditMode ? "Update Customer" : "Register Customer"}
              </Button>
            ) : (
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                onClick={() => {
                  if (!formData.name || !formData.phone || !formData.location) {
                    alert("Please fill in all required fields (Name, Phone, Location)");
                    return;
                  }
                  setActiveStep(p => p + 1);
                }}
                size="large"
                sx={{ px: 4, fontFamily: "'Poppins', sans-serif" }}
              >
                Next
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}