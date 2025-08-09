import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  Alert,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People,
  LocalHospital,
  Assessment,
  AccountCircle,
  Logout,
  Menu as MenuIcon,
  TrendingUp,
  Warning,
  CheckCircle,
  LocalPharmacy,
  Security,
  Analytics,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 260;

const DashboardPage: React.FC = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Mock analytics data
  const diseasetrends = [
    { month: 'Jan', diabetes: 45, hypertension: 32, respiratory: 28, cardiac: 15 },
    { month: 'Feb', diabetes: 52, hypertension: 38, respiratory: 24, cardiac: 18 },
    { month: 'Mar', diabetes: 48, hypertension: 35, respiratory: 31, cardiac: 22 },
    { month: 'Apr', diabetes: 61, hypertension: 42, respiratory: 29, cardiac: 19 },
    { month: 'May', diabetes: 55, hypertension: 39, respiratory: 33, cardiac: 25 },
    { month: 'Jun', diabetes: 67, hypertension: 44, respiratory: 27, cardiac: 21 },
  ];

  const medicineUsage = [
    { name: 'Metformin', usage: 340, stock: 85 },
    { name: 'Paracetamol', usage: 520, stock: 92 },
    { name: 'Amlodipine', usage: 180, stock: 67 },
    { name: 'Aspirin', usage: 290, stock: 78 },
    { name: 'Omeprazole', usage: 150, stock: 45 },
    { name: 'Cetirizine', usage: 220, stock: 88 },
  ];

  const patientDemographics = [
    { name: '0-18', value: 25, color: '#4A90E2' },
    { name: '19-35', value: 35, color: '#7ED321' },
    { name: '36-50', value: 28, color: '#F5A623' },
    { name: '51-65', value: 18, color: '#50E3C2' },
    { name: '65+', value: 14, color: '#D0021B' },
  ];

  const recentVisits = [
    { id: 'V001', patientName: 'Rajesh Kumar', doctor: 'Dr. Priya Sharma', date: '2024-01-15', diagnosis: 'Diabetes Management', status: 'completed' },
    { id: 'V002', patientName: 'Sunita Devi', doctor: 'Dr. Rajesh Gupta', date: '2024-01-15', diagnosis: 'Hypertension', status: 'in-progress' },
    { id: 'V003', patientName: 'Amit Patel', doctor: 'Dr. Priya Sharma', date: '2024-01-15', diagnosis: 'Common Cold', status: 'completed' },
    { id: 'V004', patientName: 'Priya Singh', doctor: 'Dr. Rajesh Gupta', date: '2024-01-15', diagnosis: 'Routine Checkup', status: 'scheduled' },
  ];

  const fraudAlerts = [
    { id: 'FA001', type: 'duplicate_aadhaar', severity: 'high', description: 'Duplicate Aadhaar detected for patient registration', time: '2 hours ago' },
    { id: 'FA002', type: 'stock_mismatch', severity: 'medium', description: 'Medicine stock discrepancy in PHC-002', time: '4 hours ago' },
    { id: 'FA003', type: 'suspicious_pattern', severity: 'low', description: 'Unusual prescription pattern detected', time: '6 hours ago' },
  ];

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in-progress': return 'info';
      case 'scheduled': return 'warning';
      default: return 'default';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'default';
    }
  };

  const drawer = (
    <div>
      <Toolbar>
        <LocalHospital sx={{ mr: 2, color: '#FFFFFF' }} />
        <Typography variant="h6" noWrap component="div" sx={{ color: '#FFFFFF' }}>
          SwasthaSaarthi
        </Typography>
      </Toolbar>
      <List>
        <ListItem disablePadding>
          <ListItemButton sx={{ color: '#FFFFFF' }}>
            <ListItemIcon sx={{ color: '#FFFFFF' }}>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton sx={{ color: '#FFFFFF' }} onClick={() => navigate('/patients')}>
            <ListItemIcon sx={{ color: '#FFFFFF' }}>
              <People />
            </ListItemIcon>
            <ListItemText primary="Patients" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton sx={{ color: '#FFFFFF' }} onClick={() => navigate('/visits')}>
            <ListItemIcon sx={{ color: '#FFFFFF' }}>
              <LocalHospital />
            </ListItemIcon>
            <ListItemText primary="Visits" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton sx={{ color: '#FFFFFF' }} onClick={() => navigate('/reports')}>
            <ListItemIcon sx={{ color: '#FFFFFF' }}>
              <Assessment />
            </ListItemIcon>
            <ListItemText primary="Reports" />
          </ListItemButton>
        </ListItem>
      </List>
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Admin Dashboard
          </Typography>
          <Typography variant="body2" sx={{ mr: 2 }}>
            {admin?.name}
          </Typography>
          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleMenuOpen}
            color="inherit"
          >
            <AccountCircle />
          </IconButton>
          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleLogout}>
              <Logout sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />

        <Container maxWidth="xl">
          {/* Key Metrics Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <People sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                    <Box>
                      <Typography variant="h4" component="div">
                        1,247
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Total Patients
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <TrendingUp sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                    <Box>
                      <Typography variant="h4" component="div">
                        89
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Today's Visits
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocalPharmacy sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
                    <Box>
                      <Typography variant="h4" component="div">
                        78%
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Medicine Stock
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Security sx={{ fontSize: 40, color: 'error.main', mr: 2 }} />
                    <Box>
                      <Typography variant="h4" component="div">
                        3
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Fraud Alerts
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Charts Section */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {/* Disease Trends */}
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    <Analytics sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Disease Trends
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={diseasetrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="diabetes" stroke="#D0021B" strokeWidth={2} />
                      <Line type="monotone" dataKey="hypertension" stroke="#4A90E2" strokeWidth={2} />
                      <Line type="monotone" dataKey="respiratory" stroke="#7ED321" strokeWidth={2} />
                      <Line type="monotone" dataKey="cardiac" stroke="#F5A623" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Patient Demographics */}
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Patient Demographics
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={patientDemographics}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {patientDemographics.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Medicine Usage & Stock */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    <LocalPharmacy sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Medicine Usage & Stock Levels
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={medicineUsage}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="usage" fill="#4A90E2" name="Usage This Month" />
                      <Bar dataKey="stock" fill="#7ED321" name="Stock Level %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Recent Activities & Alerts */}
          <Grid container spacing={3}>
            {/* Recent Visits */}
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Recent Patient Visits
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Patient</TableCell>
                          <TableCell>Doctor</TableCell>
                          <TableCell>Date</TableCell>
                          <TableCell>Diagnosis</TableCell>
                          <TableCell>Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {recentVisits.map((visit) => (
                          <TableRow key={visit.id}>
                            <TableCell>{visit.patientName}</TableCell>
                            <TableCell>{visit.doctor}</TableCell>
                            <TableCell>{visit.date}</TableCell>
                            <TableCell>{visit.diagnosis}</TableCell>
                            <TableCell>
                              <Chip
                                label={visit.status}
                                color={getStatusColor(visit.status) as any}
                                size="small"
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Fraud Alerts */}
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    <Security sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Fraud Alerts
                  </Typography>
                  {fraudAlerts.map((alert) => (
                    <Alert
                      key={alert.id}
                      severity={alert.severity as any}
                      sx={{ mb: 2 }}
                    >
                      <Typography variant="body2" fontWeight="medium">
                        {alert.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {alert.time}
                      </Typography>
                    </Alert>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default DashboardPage;