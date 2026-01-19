import React from "react";
import {
  Box, Grid, Card, CardContent, Typography,
  LinearProgress, Chip, Stack, Divider,
  useTheme, useMediaQuery
} from "@mui/material";
import {
  TrendingUp,
  TrendingDown,
  DirectionsCar,
  TwoWheeler,
  LocalShipping,
  People,
  EventBusy,
  Schedule,
  CheckCircle,
  PieChart
} from "@mui/icons-material";
import { motion } from "framer-motion";

const StatCard = ({ title, value, icon, color, trend, subtitle }) => {
  return (
    <Card
      component={motion.div}
      whileHover={{ y: -5, scale: 1.02 }}
      sx={{
        height: "100%",
        borderRadius: 2,
        
        p: 1,
        mb: 4,
        background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
        border: `1px solid ${color}20`,
        position: "relative",
        overflow: "hidden",
        boxShadow: `
          0 4px 6px rgba(0, 0, 0, 0.04),
          0 1px 3px rgba(0, 0, 0, 0.08),
          inset 0 0 0 1px rgba(255, 255, 255, 0.8)
        `,
        "&:hover": {
          boxShadow: `
            0 10px 25px rgba(0, 0, 0, 0.1),
            0 6px 15px ${color}20,
            inset 0 0 0 1px rgba(255, 255, 255, 0.9),
            inset 0 0 30px ${color}08
          `,
          "&::before": {
            background: `linear-gradient(90deg, ${color} 0%, ${color}CC 100%)`,
          },
          "& .icon-container": {
            background: `linear-gradient(135deg, ${color}40 0%, ${color}25 100%)`,
            boxShadow: `0 4px 12px ${color}30`,
            transform: "scale(1.05)",
          }
        },
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: `linear-gradient(90deg, ${color} 0%, ${color}99 100%)`,
          borderRadius: "8px 8px 0 0",
          transition: "background 0.3s ease"
        },
        "&::after": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          background: `radial-gradient(circle at 20% 80%, ${color}08 0%, transparent 70%)`,
          opacity: 0.6,
          zIndex: 0,
        }
      }}
    >
      <CardContent
        sx={{
          p: 2.5,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          zIndex: 1,
          background: "transparent",
        }}
      >
        {/* HEADER ROW - Title and Icon */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              color: "text.secondary",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
                  fontFamily: "Poppins, sans-serif",
              fontSize: "0.8rem",margin:"0px 20px 0px 0px"
            }}
          >
            {title}
          </Typography>

          <Box
            className="icon-container"
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              background: `linear-gradient(135deg, ${color}30 0%, ${color}15 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              border: `1px solid ${color}30`,
              boxShadow: `0 2px 8px ${color}20`,
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background: `linear-gradient(135deg, transparent 30%, ${color}10 100%)`,
                borderRadius: "inherit",
              }
            }}
          >
            {icon}
          </Box>
        </Box>

        {/* MAIN VALUE - Centered and prominent */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 2,
            position: "relative"
          }}
        >
          <Typography
            sx={{
              fontWeight: 900,
              color: color,
              fontSize: { xs: "3.5rem", sm: "4rem", md: "4.5rem" },
              lineHeight: 1,
              textShadow: `0 4px 8px ${color}25`,
              position: "relative",
                                fontFamily: "Poppins, sans-serif",
              zIndex: 1,
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: "-5px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "60%",
                height: "4px",
                background: `linear-gradient(90deg, transparent, ${color}30, transparent)`,
                borderRadius: "2px",
                opacity: 0.7
              }
            }}
          >
            {value}
          </Typography>
        </Box>

        {/* FOOTER - Trend and Subtitle */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: "auto",
            pt: 2,
            borderTop: `1px solid ${color}15`,
            background: `linear-gradient(to top, ${color}05, transparent 50%)`,
            borderRadius: "0 0 8px 8px",
            marginLeft: -3,
            marginRight: -3,
            marginBottom: -3,
            paddingLeft: 7,
            paddingRight: 3,
            paddingBottom: 1
          }}
        >
          {trend !== undefined && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                padding: "4px 8px",
                borderRadius: "6px",
                background: trend > 0 ? "rgba(76, 175, 80, 0.1)" : "rgba(244, 67, 54, 0.1)",
                border: `1px solid ${trend > 0 ? "rgba(76, 175, 80, 0.2)" : "rgba(244, 67, 54, 0.2)"}`
              }}
            >
              {trend > 0 ? (
                <TrendingUp sx={{ fontSize: 16, color: "#4caf50",fontFamily: "Poppins, sans-serif" }} />
              ) : (
                <TrendingDown sx={{ fontSize: 16, color: "#f44336",fontFamily: "Poppins, sans-serif" }} />
              )}
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: trend > 0 ? "#4caf50" : "#f44336",
                  fontFamily: "Poppins, sans-serif",
                }}
              >
                {trend > 0 ? "+" : ""}{trend}%
              </Typography>
            </Box>
          )}

          {subtitle && (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                fontWeight: 500,
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.75rem",
                textAlign: "center",
                paddingLeft: 5,
                padding: "4px 8px",
                borderRadius: "6px",
                background: "rgba(0, 0, 0, 0.02)",
                border: "1px solid rgba(0, 0, 0, 0.05)"
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

const VehicleTypeCard = ({ type, count, percentage, color, icon }) => {
  return (
    <Card
      component={motion.div}
      whileHover={{ scale: 1.03 }}
      sx={{
        borderRadius: 1,
        background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
        border: `1px solid ${color}20`,
        p: 1, ml: 3.5, pt: 4
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 2, p: 2 }}>
        <Box
          sx={{
            width: 60,
            height: 68,
            borderRadius: "12px",
            background: `linear-gradient(135deg, ${color} 0%, ${color}80 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white"
          }}
        >
          {icon}
        </Box>
        <Box sx={{ flex: 1,pl:2 }}>
          <Typography variant="h5" fontWeight={900} color={color} fontFamily={"Poppins, sans-serif"}>
            {count}
          </Typography>
          <Typography variant="body2" color="text.secondary" fontWeight={500} fontFamily={"Poppins, sans-serif"}>
            {type}s
          </Typography>
        </Box>
      </Box>

      <Box sx={{ mb: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
          <Typography variant="caption" color="text.secondary">
            Distribution
          </Typography>
          <Typography variant="caption" fontWeight={600} color={color} fontFamily={"Poppins, sans-serif"}>
            {percentage}%
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={percentage}
          sx={{
            height: 8,
            borderRadius: 4,
            backgroundColor: `${color}20`,
            "& .MuiLinearProgress-bar": {
              backgroundColor: color,
              borderRadius: 4
            }
          }}
        />
      </Box>
    </Card>
  );
};

const StatusProgressCard = ({ status, count, total, color }) => {
  const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

  return (
    <Box sx={{ mb: 2.5 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: color
            }}
          />
          <Typography variant="body2" fontWeight={600} fontFamily={"Poppins, sans-serif"}>
            {status}
          </Typography>
        </Box>
        <Typography variant="body2" fontWeight={700} fontFamily={"Poppins, sans-serif"}>
          {count} <span style={{ color: "#666", fontWeight: 500 }}>({percentage}%)</span>
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={percentage}
        sx={{
          height: 10,
          borderRadius: 5,
          backgroundColor: `${color}20`,
          "& .MuiLinearProgress-bar": {
            backgroundColor: color,
            borderRadius: 5
          }
        }}
      />
    </Box>
  );
};

export default function Statistics({ users = [] }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Calculate statistics
  const totalUsers = users.length;

  const expiredUsers = users.filter(user => {
    if (!user.endDate) return false;
    const end = new Date(user.endDate);
    const today = new Date();
    return end < today;
  }).length;

  const expiringSoonUsers = users.filter(user => {
    if (!user.endDate) return false;
    const end = new Date(user.endDate);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 30;
  }).length;

  const activeUsers = users.filter(user => {
    if (!user.endDate) return true;
    const end = new Date(user.endDate);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 30;
  }).length;

  // Calculate vehicle statistics
  const vehicleStats = users.reduce((acc, user) => {
    const vehicles = user.vehicles || [];
    vehicles.forEach(vehicle => {
      const type = (vehicle.type || "car").toLowerCase();
      acc[type] = (acc[type] || 0) + 1;
    });
    return acc;
  }, {});

  const totalVehicles = Object.values(vehicleStats).reduce((a, b) => a + b, 0);

  const carCount = vehicleStats.car || 0;
  const bikeCount = vehicleStats.bike || 0;
  const truckCount = vehicleStats.truck || 0;

  // Calculate percentages
  const carPercentage = totalVehicles > 0 ? Math.round((carCount / totalVehicles) * 100) : 0;
  const bikePercentage = totalVehicles > 0 ? Math.round((bikeCount / totalVehicles) * 100) : 0;
  const truckPercentage = totalVehicles > 0 ? Math.round((truckCount / totalVehicles) * 100) : 0;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <Box sx={{ mb: 2, mt: 3 }}>
          <Typography
            variant="h4"
            fontWeight={800}
            fontFamily={"Poppins, sans-serif"}
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",

            }}
          >
            📊 Insurance Statistics
          </Typography>
          <Typography variant="body1" component="div" color="text.secondary" m={2} ml={7}>
            Real-time insights into your insurance portfolio
          </Typography>
        </Box>

        {/* Main Statistics Cards */}
<Grid container spacing={3} sx={{ mb: 4, ml: 6 }}>
  <Grid xs={12} sm={6} md={3} mr={5}>
    <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }}>
      <StatCard
        title="Total Customers"
        value={totalUsers}
        icon={<People sx={{ color: "#667eea", fontSize: 28,fontFamily:"Poppins, sans-serif" }} />}
        color="#667eea"
        subtitle="All registered users"
        sx={{
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: `
              0 10px 20px rgba(102, 126, 234, 0.15),
              inset 0 0 0 1px rgba(102, 126, 234, 0.1),
              inset 0 0 20px rgba(102, 126, 234, 0.05)
            `,
            "& .stat-card-content": {
              background: "linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(248, 249, 255, 0.98))",
            }
          }
        }}
      />
    </motion.div>
  </Grid>

  <Grid xs={12} sm={6} md={3} mr={5}>
    <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }}>
      <StatCard
        title="Active Policies"
        value={activeUsers}
        icon={<CheckCircle sx={{ color: "#4caf50", fontSize: 28 }} />}
        color="#4caf50"
        subtitle="Valid insurance"
        sx={{
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: `
              0 10px 20px rgba(76, 175, 80, 0.15),
              inset 0 0 0 1px rgba(76, 175, 80, 0.1),
              inset 0 0 20px rgba(76, 175, 80, 0.05)
            `,
            "& .stat-card-content": {
              background: "linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(249, 255, 249, 0.98))",
            }
          }
        }}
      />
    </motion.div>
  </Grid>

  <Grid xs={12} sm={6} md={3} mr={5}>
    <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }}>
      <StatCard
        title="Expiring Soon"
        value={expiringSoonUsers}
        icon={<Schedule sx={{ color: "#ff9800", fontSize: 28 }} />}
        color="#ff9800"
        subtitle="Within 15 days"
        sx={{
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: `
              0 10px 20px rgba(255, 152, 0, 0.15),
              inset 0 0 0 1px rgba(255, 152, 0, 0.1),
              inset 0 0 20px rgba(255, 152, 0, 0.05)
            `,
            "& .stat-card-content": {
              background: "linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 253, 249, 0.98))",
            }
          }
        }}
      />
    </motion.div>
  </Grid>

  <Grid xs={12} sm={6} md={3}>
    <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }}>
      <StatCard
        title="Expired Policies"
        value={expiredUsers}
        icon={<EventBusy sx={{ color: "#f44336", fontSize: 28 }} />}
        color="#f44336"
        subtitle="Require renewal"
        sx={{
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: `
              0 10px 20px rgba(244, 67, 54, 0.15),
              inset 0 0 0 1px rgba(244, 67, 54, 0.1),
              inset 0 0 20px rgba(244, 67, 54, 0.05)
            `,
            "& .stat-card-content": {
              background: "linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 249, 249, 0.98))",
            }
          }
        }}
      />
    </motion.div>
  </Grid>
</Grid>

        {/* Vehicle Statistics & Status Progress */}
        <Grid container spacing={3}>
          {/* Vehicle Statistics - Left Column */}
          <Grid xs={12} md={8}>
            <motion.div variants={itemVariants}>
              <Card
                sx={{
                  borderRadius: 3,
                  height: "100%", m: 2, p: 1, mt: 7,
                  background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
                  border: "1px solid rgba(0,0,0,0.05)"
                }}
              >
                <CardContent sx={{ height: 345 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 5, }}>
                    <PieChart sx={{ color: "#667eea" }} />
                    <Typography variant="h6" fontWeight={700} fontFamily={"Poppins, sans-serif"}>
                      Vehicle Distribution
                    </Typography>
                    <Chip
                      label={`${totalVehicles} total`}
                      size="small"
                      sx={{ ml: "auto", backgroundColor: "#667eea10", color: "#667eea" }}
                    />
                  </Box>

                  <Grid container spacing={4}>
                    <Grid xs={12} md={4} >
                      <VehicleTypeCard
                        type="Car"
                        count={carCount}
                        percentage={carPercentage}
                        color="#667eea"
                        icon={<DirectionsCar />}
                      />
                    </Grid>
                    <Grid xs={12} md={4} >
                      <VehicleTypeCard
                        type="Bike"
                        count={bikeCount}
                        percentage={bikePercentage}
                        color="#ff9800"
                        icon={<TwoWheeler />}
                      />
                    </Grid>
                    <Grid xs={12} md={4}>
                      <VehicleTypeCard
                        type="Truck"
                        count={truckCount}
                        percentage={truckPercentage}
                        color="#f44336"
                        icon={<LocalShipping />}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Policy Status Progress - Right Column */}
          <Grid xs={12} md={4} mt={7}>
            <motion.div variants={itemVariants}>
              <Card
                sx={{
                  borderRadius: 3,
                  height: "100%",
                  background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  border: "1px solid rgba(0,0,0,0.05)"
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={700} width={440} mb={3} fontFamily={"Poppins, sans-serif"}>
                    Policy Status Breakdown
                  </Typography>

                  <StatusProgressCard
                    status="Active"
                    count={activeUsers}
                    total={totalUsers}
                    color="#4caf50"
                  />

                  <StatusProgressCard
                    status="Expiring Soon"
                    count={expiringSoonUsers}
                    total={totalUsers}
                    color="#ff9800"
                  />

                  <StatusProgressCard
                    status="Expired"
                    count={expiredUsers}
                    total={totalUsers}
                    color="#f44336"
                  />

                  <Divider sx={{ my: 3 }} />

                  <Stack direction="row" spacing={2} justifyContent="center">
                    <Box sx={{ textAlign: "center" }}>
                      <Typography variant="h5" fontWeight={800} color="#4caf50" fontFamily={"Poppins, sans-serif"}>
                        {totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Active Rate
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography variant="h5" fontWeight={800} color="#f44336" fontFamily={"Poppins, sans-serif"}>
                        {totalUsers > 0 ? Math.round((expiredUsers / totalUsers) * 100) : 0}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Expired Rate
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>

                <Box height={80}/>
        {/* Quick Stats at Bottom */}
        <motion.div variants={itemVariants}>
          <Card
            sx={{
              mt: 10,
              borderRadius: 3,
              background: "linear-gradient(135deg, #667eea08 0%, #764ba208 100%)",
              border: "1px solid rgba(102, 126, 234, 0.1)",
              overflow: "hidden",m:2
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Grid
                container
                spacing={3}
                alignItems="center"
                justifyContent="center"
              >
                <Grid xs={12} sm={6} md={3}>
                  <Box sx={{
                    textAlign: "center",
                    p: 2,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <Typography variant="h2" fontWeight={800} color="#667eea" fontFamily={"Poppins, sans-serif"}>
                      {totalVehicles}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1 }} fontFamily={"Poppins, sans-serif"}>
                      Total Vehicles
                    </Typography>
                  </Box>
                </Grid>

                <Grid xs={12} sm={6} md={3}>
                  <Box sx={{
                    textAlign: "center",
                    p: 2,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <Typography variant="h2" fontWeight={800} color="#4caf50" fontFamily={"Poppins, sans-serif"}>
                      {activeUsers}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1 }} fontFamily={"Poppins, sans-serif"}>
                      Active Policies
                    </Typography>
                  </Box>
                </Grid>

                <Grid xs={12} sm={6} md={3}>
                  <Box sx={{
                    textAlign: "center",
                    p: 2,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <Typography variant="h2" fontWeight={800} color="#ff9800" fontFamily={"Poppins, sans-serif"}>
                      {expiringSoonUsers}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1 }} fontFamily={"Poppins, sans-serif"}>
                      Need Attention
                    </Typography>
                  </Box>
                </Grid>

                <Grid xs={12} sm={6} md={3}>
                  <Box sx={{
                    textAlign: "center",
                    p: 2,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <Typography variant="h2" fontWeight={800} color="#f44336" fontFamily={"Poppins, sans-serif"}>
                      {expiredUsers}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1 }} fontFamily={"Poppins, sans-serif"}>
                      Require Renewal
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </Box>
  );
}