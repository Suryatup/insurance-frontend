import React, { useState, useEffect } from 'react';
import axios from "axios";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  Container,
  AppBar,
} from '@mui/material';
import {
  EmailOutlined,
  LockOutlined,
  ArrowForward,
  AdminPanelSettings,
  VerifiedUser,
  Security
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import poster from "../assets/poster.png";
import AppBarTop from "../components/AppBar";


const API_BASE_URL = process.env.REACT_APP_GATEWAY_BASE_URL;
const API = axios.create({
  baseURL: API_BASE_URL
});

const MotionPaper = motion.create(Paper);
const MotionBox = motion.create(Box);
const LoginPage = ({ onLoginSuccess ,setUserName}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [particles, setParticles] = useState([]);

  const adminCredentials = {
    email: "admin@test.com",
    password: "admin123"
  };

  // Create floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise(r => setTimeout(r, 800));

    // if (
    //   formData.email === adminCredentials.email &&
    //   formData.password === adminCredentials.password
    // ) {
    //   onLoginSuccess("admin");
    // } else {
    //   setError("Invalid email or password");
    //   setIsLoading(false);
    // }
    var loginJson={
    "userName":formData.userName,
    "passWord":formData.password 
    }
     API.post("/auth/login",loginJson).then((responce)=>{
      if(responce){
         console.log(responce)
         setUserName(responce.data.userName);
         localStorage.setItem("token", responce.data.token);
         onLoginSuccess("admin");
      }
      }) .catch(err => {
    if (err.response) {
     setError("Invalid UserName or password");
      setIsLoading(false);    } 
    else {
      console.error("Network error", err.message);
    }
  });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #2d3748 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(56, 109, 152, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(76, 175, 80, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(203, 94, 114, 0.08) 0%, transparent 50%)
          `,
          zIndex: 1
        }
      }}
    >
      {/* Animated Background Particles */}
      {particles.map((particle) => (
        <MotionBox
          key={particle.id}
          sx={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(102,126,234,0.3))',
            pointerEvents: 'none',
            zIndex: 1
          }}
          animate={{
            y: ['0%', '-100%', '0%'],
            x: ['0%', `${Math.sin(particle.id) * 20}%`, '0%'],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Animated Circles */}
      <MotionBox
        sx={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 109, 152, 0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
          top: '10%',
          left: '10%',
          zIndex: 1
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <MotionBox
        sx={{
          position: 'absolute',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(76, 175, 80, 0.08) 0%, transparent 70%)',
          filter: 'blur(30px)',
          bottom: '15%',
          right: '10%',
          zIndex: 1
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <MotionPaper
          elevation={24}
          initial={{ opacity: 0, y: 50, rotateX: -10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          sx={{
            display: 'flex',
            borderRadius: 4,
            overflow: 'hidden',
            minHeight: 500,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: `
              0 20px 60px rgba(0, 0, 0, 0.3),
              0 0 0 1px rgba(255, 255, 255, 0.1),
              inset 0 0 0 1px rgba(255, 255, 255, 0.05)
            `
          }}
        >
          {/* LEFT SIDE – IMAGE WITH OVERLAY */}
          <Box
            sx={{
              flex: 1,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <motion.img
              src={poster}
              alt="Insurance"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            />
            {/* Gradient Overlay */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(135deg, rgba(12, 15, 30, 0.7) 0%, rgba(56, 109, 152, 0.5) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                p: 4
              }}
            >
              <MotionBox
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                sx={{ textAlign: 'center' }}
              >
                <VerifiedUser sx={{ fontSize: 60, color: 'white', mb: 2, opacity: 0.9 }} />
                <Typography
                  variant="h3"
                  sx={{
                    color: 'white',
                    fontWeight: 800,
                    fontFamily: "'Montserrat', sans-serif",
                    mb: 1,
                    textShadow: '0 2px 10px rgba(0,0,0,0.3)'
                  }}
                >
                  GateWay
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    color: 'rgba(255,255,255,0.9)',
                    fontWeight: 600,
                    fontFamily: "'Montserrat', sans-serif",
                    letterSpacing: 3,
                    textShadow: '0 2px 8px rgba(0,0,0,0.2)'
                  }}
                >
                  INSURANCE
                </Typography>
              </MotionBox>
            </Box>
          </Box>

          {/* RIGHT SIDE – LOGIN FORM */}
          <MotionBox
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            sx={{
              flex: 1,
              p: 4,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(248,250,252,0.95))'
            }}
          >
            {/* Logo/Brand at top */}
            <MotionBox
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.6 }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 4
              }}
            >
              <Box sx={{
                width: 50,
                height: 50,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #386d98, #4caf50)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mr: 2,
                boxShadow: '0 4px 15px rgba(56, 109, 152, 0.3)'
              }}>
                <Security sx={{ color: 'white', fontSize: 28 }} />
              </Box>
              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    fontFamily: "'Montserrat', sans-serif",
                    background: 'linear-gradient(90deg, #386d98, #4caf50)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  GateWay
                </Typography>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 600,
                    letterSpacing: 1
                  }}
                >
                  Insurance Admin
                </Typography>
              </Box>
            </MotionBox>
            <Typography
              variant="h4"
              fontWeight={600}
              sx={{
                textAlign: 'center',
                mb: 4,
                color: '#334155'
              }}
            >
              Sign in to Admin
            </Typography>
            <form onSubmit={handleSubmit}>
              <MotionBox
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <TextField
                  fullWidth
                  name="userName"
                  label="UserName"
                  value={formData.userName}
                  onChange={handleChange}
                  margin="normal"
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlined sx={{ color: '#386d98' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      backgroundColor: 'rgba(56,109,152,0.04)',
                      transition: 'all 0.3s ease',
                      '& fieldset': {
                        borderColor: 'rgba(56,109,152,0.25)',
                      },
                      '&:hover fieldset': {
                        borderColor: '#386d98',
                        boxShadow: '0 0 0 3px rgba(56,109,152,0.12)',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#386d98',
                        boxShadow: '0 0 0 4px rgba(56,109,152,0.2)',
                      }
                    }
                  }}
                />
              </MotionBox>
              <MotionBox
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <TextField
                  fullWidth
                  name="password"
                  type="password"
                  label="Admin Password"
                  value={formData.password}
                  onChange={handleChange}
                  margin="normal"
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlined sx={{ color: '#386d98' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      backgroundColor: 'rgba(56,109,152,0.04)',
                      transition: 'all 0.3s ease',
                      '& fieldset': {
                        borderColor: 'rgba(56,109,152,0.25)',
                      },
                      '&:hover fieldset': {
                        borderColor: '#386d98',
                        boxShadow: '0 0 0 3px rgba(56,109,152,0.12)',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#386d98',
                        boxShadow: '0 0 0 4px rgba(56,109,152,0.2)',
                      }
                    }
                  }}
                />
              </MotionBox>

              {error && (
                <MotionBox
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" }}
                >
                  <Alert
                    severity="error"
                    sx={{
                      mt: 2,
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
                      border: '1px solid #fecaca'
                    }}
                  >
                    {error}
                  </Alert>
                </MotionBox>
              )}

              <MotionBox
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <Button
                  fullWidth
                  type="submit"
                  disabled={isLoading}
                  startIcon={<AdminPanelSettings />}
                  endIcon={<ArrowForward />}
                  sx={{
                    mt: 4,
                    py: 1.8,
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: '1rem',
                    letterSpacing: 0.5,
                    color: '#ffffff',
                    background: 'linear-gradient(135deg, #386d98 0%, #2a5778 100%)',
                    boxShadow: '0 4px 15px rgba(56, 109, 152, 0.4)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
                      transition: 'left 0.6s ease'
                    },
                    '&:hover': {
                      background: 'linear-gradient(135deg, #2a5778 0%, #386d98 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(56, 109, 152, 0.6)',
                      '&::before': {
                        left: '100%'
                      }
                    },
                    '&:active': {
                      transform: 'translateY(0)'
                    }
                  }}
                >
                  {isLoading ? 'Authenticating...' : 'Access Dashboard'}
                </Button>
              </MotionBox>
            </form>

            {/* Subtle footer text */}
            <MotionBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              sx={{ mt: 4, textAlign: 'center' }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.7rem',
                  letterSpacing: 1,
                  opacity: 0.7
                }}
              >
                Secure Admin Portal • v2.0
              </Typography>
            </MotionBox>
          </MotionBox>
        </MotionPaper>
      </Container>
    </Box>
  );
};

export default LoginPage;
