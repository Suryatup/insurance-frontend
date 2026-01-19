import React from "react";
import {
  Avatar,
  Box,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography
} from "@mui/material";
import { AccessTime } from "@mui/icons-material";
import {
  Dashboard as DashboardIcon,
  PersonAdd as PersonAddIcon,
  People as PeopleIcon
} from "@mui/icons-material";
import anna from "../assets/anna.jpeg";

const drawerWidth = 292;

export default function Sidebar({
  drawerOpen,
  toggleDrawer,
  activeSection,
  setActiveSection,
  onLogout
}) {
  const menuItems = [
    { label: "Dashboard", section: "dashboard", icon: <DashboardIcon /> },
    { label: "Customer Registration", section: "registration", icon: <PersonAddIcon /> },
    { label: "Customer Details", section: "users", icon: <PeopleIcon /> }
  ];

  // ✅ READ login time (display only)
  const loginTime = localStorage.getItem("lastLoginTime");
  const loginDate = loginTime ? new Date(loginTime) : null;

  return (
    <Drawer
      open={drawerOpen}
      onClose={toggleDrawer}
      variant="temporary"
      ModalProps={{ keepMounted: true }}
      sx={{
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          background: "linear-gradient(180deg, #2f3b4a 0%, #1e293b 100%)",
          color: "#fff",
          border: "none",
          boxShadow: "10px 0 30px rgba(0,0,0,.35)"
        }
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column", pt: 2 }}>

        {/* HEADER */}
        <Box sx={{ p: 3, borderBottom: "1px solid rgba(255,255,255,.25)" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              alignItems: "center"
            }}
          >
            <Avatar
              sx={{ bgcolor: "#ef5350", width: 70, height: 70 }}
              alt="Profile Picture"
              src={anna}
            />
            <Typography 
              fontWeight={700} 
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "1.1rem"
              }}
            >
              Administrator
            </Typography>
          </Box>

          {/* ✅ LOGIN TIME DISPLAY */}
          {loginDate && (
            <Box
              sx={{
                mt: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
                background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
                border: "1px solid rgba(255,255,255,0.15)",
                p: 1,
                borderRadius: 2,
                backdropFilter: "blur(10px)"
              }}
            >
              <AccessTime 
                fontSize="small" 
                sx={{ 
                  fontSize: 12, 
                  opacity: 0.7,
                  fontFamily: "'Poppins', sans-serif"
                }} 
              />
              <Typography
                variant="caption"
                sx={{ 
                  fontSize: 10, 
                  fontWeight: 500, 
                  letterSpacing: 0.3,
                  fontFamily: "'Poppins', sans-serif"
                }}
              >
                {loginDate.toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                })}
                {" • "}
                {loginDate.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit"
                })}
              </Typography>
            </Box>
          )}
        </Box>

        {/* MENU */}
        <Box sx={{ p: 2 }}>
          <List>
            {menuItems.map(m => (
              <ListItemButton
                key={m.section}
                onClick={() => {
                  setActiveSection(m.section);
                  toggleDrawer();
                }}
                sx={{
                  borderRadius: 2,
                  mb: 0.8,
                  background:
                    activeSection === m.section
                      ? "linear-gradient(90deg, rgba(234,209,230,.25), rgba(234,209,230,.05))"
                      : "transparent",
                  borderLeft:
                    activeSection === m.section
                      ? "6px solid #d32f2f"
                      : "6px solid transparent",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    background: "linear-gradient(90deg, rgba(234,209,230,.3), rgba(234,209,230,.1))",
                    transform: "translateX(4px)"
                  }
                }}
              >
                <ListItemIcon sx={{ color: "#fff", minWidth: 40 }}>
                  {m.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={m.label} 
                  primaryTypographyProps={{
                    sx: {
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.95rem"
                    }
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Box>

        {/* FOOTER */}
        <Box
          sx={{
            mt: "auto",
            p: 2,
            borderTop: "1px solid rgba(255,255,255,.25)"
          }}
        >
          <Button
            fullWidth
            variant="outlined"
            onClick={() => {
              toggleDrawer();
              onLogout();
            }}
            sx={{
              color: "#fff",
              borderColor: "rgba(255,255,255,.7)",
              borderRadius: 2,
              fontWeight: 600,
              fontFamily: "'Poppins', sans-serif",
              textTransform: "none",
              fontSize: "0.95rem",
              py: 1,
              "&:hover": {
                background: "rgba(239,83,80,.2)",
                borderColor: "#ef5350"
              }
            }}
          >
            Logout
          </Button>
        </Box>

      </Box>
    </Drawer>
  );
}