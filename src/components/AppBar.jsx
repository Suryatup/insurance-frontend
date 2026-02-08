import React, { useState, useEffect } from "react";
import { Box, IconButton, Typography, Avatar, Badge } from "@mui/material";
import { Menu as MenuIcon, Close as CloseIcon } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { motion } from "framer-motion";
import AppComponent from "../App";

import logo from "../assets/logoo.png";

const ClickableBox = styled(Box)(() => ({
  cursor: "pointer",
  "&:hover": { opacity: 0.8 }
}));

export default function AppBarTop(props) {
  const { drawerOpen, toggleDrawer, setActiveSection,userName } = props;
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isMenuHovered, setIsMenuHovered] = useState(false);
  
  

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setScrolled(currentScrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Animated gradient based on scroll
  const getBackground = () => {
    if (!scrolled) return "transparent";

    const scrollPercent = Math.min(scrollY / 200, 1);
    return `
      linear-gradient(
        90deg,
        rgba(36, 16, 62, ${0.95 + scrollPercent * 0.05}) 0%,
        rgba(38, 18, 79, ${0.95 + scrollPercent * 0.05}) 25%,
        rgba(11, 14, 65, ${0.95 + scrollPercent * 0.05}) 50%,
        rgba(38, 18, 79, ${0.95 + scrollPercent * 0.05}) 75%,
        rgba(36, 16, 62, ${0.95 + scrollPercent * 0.05}) 100%
      ),
      radial-gradient(
        circle at 20% 50%,
        rgba(102, 126, 234, 0.15) 0%,
        transparent 50%
      ),
      radial-gradient(
        circle at 80% 50%,
        rgba(118, 75, 162, 0.15) 0%,
        transparent 50%
      )
    `;
  };

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 20,
        delay: 0.1
      }}
    >
      <Box
        sx={{
          position: "fixed",
          height: "12%",
          minHeight: 70,
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 25px",
          zIndex: 1000,
          background: getBackground(),
          backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          borderBottom: scrolled
            ? `1px solid rgba(102, 126, 234, ${0.2 + scrollY * 0.001})`
            : "none",
          boxShadow: scrolled
            ? `0 5px 30px rgba(0, 0, 0, 0.3),
               0 0 0 1px rgba(102, 126, 234, 0.15),
               inset 0 1px 0 rgba(255, 255, 255, 0.1)`
            : "none",
          transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: scrolled
              ? "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.03), transparent)"
              : "none",
            transform: "translateX(-100%)",
            animation: scrolled ? "shine 8s infinite linear" : "none",
            pointerEvents: "none"
          }
        }}
      >
        {/* Floating particles effect */}
        {scrolled && (
          <>
            <Box sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              pointerEvents: "none",
              "& span": {
                position: "absolute",
                width: "2px",
                height: "2px",
                background: "rgba(255, 255, 255, 0.3)",
                borderRadius: "50%",
                animation: "floatParticle 15s infinite linear",
                "&:nth-of-type(1)": { top: "20%", left: "10%", animationDelay: "0s" },
                "&:nth-of-type(2)": { top: "40%", left: "85%", animationDelay: "3s" },
                "&:nth-of-type(3)": { top: "60%", left: "30%", animationDelay: "6s" },
                "&:nth-of-type(4)": { top: "80%", left: "70%", animationDelay: "9s" },
                "&:nth-of-type(5)": { top: "10%", left: "50%", animationDelay: "12s" }
              }
            }}>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </Box>
          </>
        )}

        {/* LEFT — MENU + BRAND */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, position: "relative", zIndex: 1 }}>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <IconButton
              onClick={toggleDrawer}
              onMouseEnter={() => setIsMenuHovered(true)}
              onMouseLeave={() => setIsMenuHovered(false)}
              sx={{
                color: scrolled ? "#ffffffff" : "#ffffffff",
                width: 40, // Add width
                height: 40,
                minWidth: 40, // Ensure minimum width
                minHeight: 40, // Ensure minimum height
                background: scrolled
                  ? "rgba(30, 28, 28, 0.25)"
                  : "rgba(10, 19, 60, 0.2)",
                transition: "all 0.3s ease",
                border: scrolled
                  ? "1px solid rgba(102, 126, 234, 0.3)"
                  : "1px solid rgba(102, 126, 234, 0.2)",
                borderRadius: "50%", // Explicitly set border radius
                display: "flex", // Ensure flex display
                alignItems: "center", // Center vertically
                justifyContent: "center", // Center horizontally
                "&:hover": {
                  background: scrolled
                    ? "rgba(102, 126, 234, 0.3)"
                    : "rgba(102, 126, 234, 0.25)",
                  transform: "scale(1.1)",
                  boxShadow: "0 0 20px rgba(102, 126, 234, 0.4)"
                }
              }}
            >
              <motion.div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
                animate={{ rotate: isMenuHovered ? (drawerOpen ? -180 : 180) : 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {drawerOpen ? <CloseIcon /> : <MenuIcon />}
              </motion.div>
            </IconButton>
          </motion.div>

          <ClickableBox onClick={() => setActiveSection("dashboard")}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Typography
                variant="h5"
                fontWeight={700}
                sx={{
                  color: "black", // this will now apply correctly
                  fontFamily: "'Quicksand', sans-serif",
                  letterSpacing: "1.2px",
                  transition: "all 0.4s ease",
                  position: "relative",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: -2,
                    left: 0,
                    width: "100%",
                    height: "2px",
                    background: scrolled
                      ? "linear-gradient(90deg, #667eea, #764ba2, #f99c2c, #667eea)"
                      : "linear-gradient(90deg, #ffffff, #ffffff, #f99c2c, #ffffff)",
                    backgroundSize: "300% auto",
                    transform: "scaleX(0)",
                    transformOrigin: "right",
                    transition: "transform 0.4s ease",
                    animation: scrolled ? "textShine 4s infinite linear" : "none"
                  },
                  "&:hover": {
                    "&::after": {
                      transform: "scaleX(1)",
                      transformOrigin: "left"
                    }
                  }
                }}
              >
                GateWay Insurance
              </Typography>
            </motion.div>
          </ClickableBox>
        </Box>

        {/* RIGHT — ADMIN NAME + LOGO */}
        <Box sx={{
          display: "flex",
          alignItems: "center",
          gap: 3,
          position: "relative",
          zIndex: 1
        }}>

          {/* Admin Profile with Enhanced Effects */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                backgroundColor: scrolled
                  ? "rgba(255, 255, 255, 0.1)"
                  : "rgba(102, 126, 234, 0.1)",
                padding: "6px 15px 6px 8px",
                borderRadius: "50px",
                border: scrolled
                  ? "1px solid rgba(255, 255, 255, 0.2)"
                  : "1px solid rgba(102, 126, 234, 0.2)",
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: scrolled
                    ? "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)"
                    : "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)",
                  zIndex: 1
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: "-100%",
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
                  transition: "left 0.7s ease"
                },
                "&:hover": {
                  backgroundColor: scrolled
                    ? "rgba(255, 255, 255, 0.15)"
                    : "rgba(102, 126, 234, 0.15)",
                  borderColor: scrolled
                    ? "rgba(255, 255, 255, 0.4)"
                    : "rgba(102, 126, 234, 0.4)",
                  transform: "translateY(-2px)",
                  boxShadow: scrolled
                    ? `0 10px 30px rgba(102, 126, 234, 0.3),
                       0 0 40px rgba(102, 126, 234, 0.15) inset`
                    : `0 10px 30px rgba(102, 126, 234, 0.2),
                       0 0 40px rgba(102, 126, 234, 0.1) inset`,
                  "&::after": {
                    left: "100%"
                  }
                }
              }}
            >
              {/* Avatar with rotating rings */}
              <Box sx={{ position: "relative" }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: "absolute",
                    top: -5,
                    left: -5,
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    border: "2px solid transparent",
                    borderTopColor: "#667eea",
                    borderRightColor: "#764ba2",
                    borderBottomColor: "#f99c2c",
                    borderLeftColor: "#4caf50",
                    zIndex: 0
                  }}
                />

                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    background: scrolled
                      ? "linear-gradient(135deg, #667eea, #764ba2, #f99c2c)"
                      : "linear-gradient(135deg, #667eea, #764ba2)",
                    fontSize: "1rem",
                    fontWeight: "bold",
                    position: "relative",
                    zIndex: 2,
                    transition: "all 0.4s ease",
                    border: "2px solid rgba(255, 255, 255, 0.2)"
                  }}
                >
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                  >
                    {userName.slice(0, 2).toUpperCase()}
                  </motion.span>
                </Avatar>

                {/* Status indicator */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "#4caf50",
                    zIndex: 3,
                    border: "2px solid rgba(255, 255, 255, 0.8)",
                    boxShadow: "0 0 10px #4caf50"
                  }}
                />
              </Box>

              {/* Admin Name */}
              <Box>
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  sx={{
                    fontFamily: "'Montserrat', sans-serif",
                    color: "#ffffff",
                    letterSpacing: "0.5px",
                    position: "relative",
                    zIndex: 2,
                    fontSize: "1rem"
                  }}
                >
                 {userName.toUpperCase()}
                </Typography>
              </Box>
            </Box>
          </motion.div>

          {/* Logo with glow effect */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Box
              component="img"
              src={logo}
              alt="Logo"
              sx={{
                height: 45,
                borderRadius: 8,
                objectFit: "contain",
                cursor: "pointer",
                border: scrolled
                  ? "2px solid rgba(102, 126, 234, 0.4)"
                  : "2px solid rgba(102, 126, 234, 0.3)",
                boxShadow: scrolled
                  ? "0 0 20px rgba(102, 126, 234, 0.3)"
                  : "none",
                transition: "all 0.3s ease",
                "&:hover": {
                  boxShadow: "0 0 30px rgba(102, 126, 234, 0.5)",
                  borderColor: "rgba(102, 126, 234, 0.6)"
                }
              }}
              onClick={() => setActiveSection("dashboard")}
            />
          </motion.div>
        </Box>

        {/* Add global styles for animations */}
        <style>{`
          @keyframes textShine {
            0% { background-position: 0% center; }
            100% { background-position: 300% center; }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.2); }
          }
          @keyframes shine {
            0% { transform: translateX(-100%) rotate(0deg); }
            100% { transform: translateX(100%) rotate(0deg); }
          }
          @keyframes floatParticle {
            0% { transform: translateY(0) translateX(0); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100px) translateX(100px); opacity: 0; }
          }
        `}</style>
      </Box>
    </motion.div>
  );
}