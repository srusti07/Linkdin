import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Tabs,
  Tab,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Card,
  CardContent,
  CardActions,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Slider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';

// Icons
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SecurityIcon from '@mui/icons-material/Security';
import PersonIcon from '@mui/icons-material/Person';
import ApiIcon from '@mui/icons-material/Api';
import ScheduleIcon from '@mui/icons-material/Schedule';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PhotoCamera from '@mui/icons-material/PhotoCamera';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ py: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const Settings = () => {
  const [tabValue, setTabValue] = useState(0);
  const [linkedInConnected, setLinkedInConnected] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    connectionAccepted: true,
    messageReceived: true,
    campaignUpdates: true,
    weeklyReports: true,
  });
  const [dailyLimit, setDailyLimit] = useState(25);
  const [messageDelay, setMessageDelay] = useState([2, 5]); // Min and max delay in minutes
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Jamie Smith',
    email: 'jamie.smith@example.com',
    company: 'SalesAI',
    role: 'Sales Manager',
    phone: '+1 (555) 123-4567',
  });
  const [editingProfile, setEditingProfile] = useState(false);
  const [apiKeys, setApiKeys] = useState([
    { id: 1, name: 'OpenAI API Key', key: '••••••••••••••••••••••••••', status: 'active' },
    { id: 2, name: 'LinkedIn API Key', key: '••••••••••••••••••••••••••', status: 'active' },
  ]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleNotificationChange = (event) => {
    setNotificationSettings({
      ...notificationSettings,
      [event.target.name]: event.target.checked,
    });
  };

  const handleDailyLimitChange = (event, newValue) => {
    setDailyLimit(newValue);
  };

  const handleMessageDelayChange = (event, newValue) => {
    setMessageDelay(newValue);
  };

  const handleSaveSettings = () => {
    setSnackbar({
      open: true,
      message: 'Settings saved successfully!',
      severity: 'success',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleConnectLinkedIn = () => {
    // In a real app, this would initiate OAuth flow with LinkedIn
    setTimeout(() => {
      setLinkedInConnected(true);
      setSnackbar({
        open: true,
        message: 'LinkedIn account connected successfully!',
        severity: 'success',
      });
    }, 1500);
  };

  const handleDisconnectLinkedIn = () => {
    setOpenDeleteDialog(true);
  };

  const confirmDisconnectLinkedIn = () => {
    setLinkedInConnected(false);
    setOpenDeleteDialog(false);
    setSnackbar({
      open: true,
      message: 'LinkedIn account disconnected successfully!',
      severity: 'info',
    });
  };

  const handleEditProfile = () => {
    setEditingProfile(true);
  };

  const handleSaveProfile = () => {
    setEditingProfile(false);
    setSnackbar({
      open: true,
      message: 'Profile updated successfully!',
      severity: 'success',
    });
  };

  const handleProfileChange = (event) => {
    setProfileData({
      ...profileData,
      [event.target.name]: event.target.value,
    });
  };

  const handleAddApiKey = () => {
    // In a real app, this would open a dialog to add a new API key
    const newKey = {
      id: apiKeys.length + 1,
      name: 'New API Key',
      key: '••••••••••••••••••••••••••',
      status: 'active',
    };
    setApiKeys([...apiKeys, newKey]);
    setSnackbar({
      open: true,
      message: 'New API key added successfully!',
      severity: 'success',
    });
  };

  const handleDeleteApiKey = (id) => {
    setApiKeys(apiKeys.filter(key => key.id !== id));
    setSnackbar({
      open: true,
      message: 'API key deleted successfully!',
      severity: 'success',
    });
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Configure your account, notifications, and automation preferences
      </Typography>

      <Paper sx={{ width: '100%' }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="settings tabs"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab icon={<PersonIcon />} label="Profile" />
          <Tab icon={<LinkedInIcon />} label="LinkedIn" />
          <Tab icon={<NotificationsIcon />} label="Notifications" />
          <Tab icon={<ScheduleIcon />} label="Automation" />
          <Tab icon={<ApiIcon />} label="API Keys" />
          <Tab icon={<SecurityIcon />} label="Security" />
        </Tabs>

        {/* Profile Tab */}
        <TabPanel value={tabValue} index={0}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ position: 'relative' }}>
                    <Avatar
                      alt={profileData.name}
                      src="/static/images/avatar/1.jpg"
                      sx={{ width: 100, height: 100, mr: 3 }}
                    />
                    <IconButton 
                      sx={{ 
                        position: 'absolute', 
                        bottom: 0, 
                        right: 12, 
                        backgroundColor: 'white',
                        '&:hover': { backgroundColor: '#f5f5f5' },
                      }}
                      size="small"
                    >
                      <PhotoCamera fontSize="small" />
                    </IconButton>
                  </Box>
                  <Box>
                    <Typography variant="h5">{profileData.name}</Typography>
                    <Typography variant="body1" color="text.secondary">
                      {profileData.role} at {profileData.company}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {profileData.email}
                    </Typography>
                  </Box>
                </Box>
                <Button
                  variant="outlined"
                  startIcon={editingProfile ? <SaveIcon /> : <EditIcon />}
                  onClick={editingProfile ? handleSaveProfile : handleEditProfile}
                >
                  {editingProfile ? 'Save' : 'Edit Profile'}
                </Button>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={profileData.name}
                    onChange={handleProfileChange}
                    disabled={!editingProfile}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    value={profileData.email}
                    onChange={handleProfileChange}
                    disabled={!editingProfile}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Company"
                    name="company"
                    value={profileData.company}
                    onChange={handleProfileChange}
                    disabled={!editingProfile}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Job Title"
                    name="role"
                    value={profileData.role}
                    onChange={handleProfileChange}
                    disabled={!editingProfile}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleProfileChange}
                    disabled={!editingProfile}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </TabPanel>

        {/* LinkedIn Tab */}
        <TabPanel value={tabValue} index={1}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                LinkedIn Account
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Connect your LinkedIn account to enable automated outreach and messaging
              </Typography>

              {linkedInConnected ? (
                <Box sx={{ mt: 2 }}>
                  <Alert severity="success" sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CheckCircleIcon sx={{ mr: 1 }} />
                      <Typography variant="body1">
                        Your LinkedIn account is connected and working properly
                      </Typography>
                    </Box>
                  </Alert>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Avatar sx={{ bgcolor: '#0077B5', mr: 2 }}>
                      <LinkedInIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle1">Jamie Smith</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Sales Manager at SalesAI
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Connected on May 15, 2023
                      </Typography>
                    </Box>
                  </Box>

                  <Button
                    variant="outlined"
                    color="error"
                    onClick={handleDisconnectLinkedIn}
                  >
                    Disconnect Account
                  </Button>
                </Box>
              ) : (
                <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Avatar sx={{ bgcolor: '#0077B5', width: 60, height: 60, mb: 2 }}>
                    <LinkedInIcon fontSize="large" />
                  </Avatar>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    You haven't connected your LinkedIn account yet
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<LinkedInIcon />}
                    onClick={handleConnectLinkedIn}
                    sx={{ bgcolor: '#0077B5', '&:hover': { bgcolor: '#005582' } }}
                  >
                    Connect with LinkedIn
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>

          {linkedInConnected && (
            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  LinkedIn Permissions
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Manage what actions SalesAI can perform on your behalf
                </Typography>

                <List>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircleIcon color="success" />
                    </ListItemIcon>
                    <ListItemText
                      primary="View your LinkedIn profile"
                      secondary="Access your basic profile information"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircleIcon color="success" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Send connection requests"
                      secondary="Send connection requests to prospects on your behalf"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircleIcon color="success" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Send messages"
                      secondary="Send messages to your connections"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircleIcon color="success" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Search for prospects"
                      secondary="Search for potential prospects based on your criteria"
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          )}
        </TabPanel>

        {/* Notifications Tab */}
        <TabPanel value={tabValue} index={2}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Notification Preferences
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Configure how and when you receive notifications
              </Typography>

              <List>
                <ListItem>
                  <ListItemText
                    primary="Email Notifications"
                    secondary="Receive notifications via email"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={notificationSettings.emailNotifications}
                        onChange={handleNotificationChange}
                        name="emailNotifications"
                        color="primary"
                      />
                    }
                    label=""
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary="Connection Accepted"
                    secondary="When someone accepts your connection request"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={notificationSettings.connectionAccepted}
                        onChange={handleNotificationChange}
                        name="connectionAccepted"
                        color="primary"
                        disabled={!notificationSettings.emailNotifications}
                      />
                    }
                    label=""
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary="Message Received"
                    secondary="When you receive a new message from a prospect"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={notificationSettings.messageReceived}
                        onChange={handleNotificationChange}
                        name="messageReceived"
                        color="primary"
                        disabled={!notificationSettings.emailNotifications}
                      />
                    }
                    label=""
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary="Campaign Updates"
                    secondary="Daily updates on your active campaigns"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={notificationSettings.campaignUpdates}
                        onChange={handleNotificationChange}
                        name="campaignUpdates"
                        color="primary"
                        disabled={!notificationSettings.emailNotifications}
                      />
                    }
                    label=""
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary="Weekly Reports"
                    secondary="Receive weekly performance reports"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={notificationSettings.weeklyReports}
                        onChange={handleNotificationChange}
                        name="weeklyReports"
                        color="primary"
                        disabled={!notificationSettings.emailNotifications}
                      />
                    }
                    label=""
                  />
                </ListItem>
              </List>
            </CardContent>
            <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSaveSettings}
              >
                Save Preferences
              </Button>
            </CardActions>
          </Card>
        </TabPanel>

        {/* Automation Tab */}
        <TabPanel value={tabValue} index={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Automation Settings
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Configure how SalesAI automates your LinkedIn outreach
              </Typography>

              <Box sx={{ mb: 4 }}>
                <Typography id="daily-limit-slider" gutterBottom>
                  Daily Connection Limit: {dailyLimit}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Maximum number of connection requests to send per day (LinkedIn's limit is 100/week)
                </Typography>
                <Slider
                  value={dailyLimit}
                  onChange={handleDailyLimitChange}
                  aria-labelledby="daily-limit-slider"
                  valueLabelDisplay="auto"
                  step={5}
                  marks
                  min={5}
                  max={50}
                />
              </Box>

              <Box sx={{ mb: 4 }}>
                <Typography id="message-delay-slider" gutterBottom>
                  Message Delay: {messageDelay[0]}-{messageDelay[1]} minutes
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Random delay between sending connection requests and follow-up messages
                </Typography>
                <Slider
                  value={messageDelay}
                  onChange={handleMessageDelayChange}
                  aria-labelledby="message-delay-slider"
                  valueLabelDisplay="auto"
                  step={1}
                  marks
                  min={1}
                  max={60}
                />
              </Box>

              <Box sx={{ mb: 4 }}>
                <Typography gutterBottom>Working Hours</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Only send messages during these hours to appear more human-like
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Start Time</InputLabel>
                      <Select
                        value="9:00 AM"
                        label="Start Time"
                      >
                        <MenuItem value="8:00 AM">8:00 AM</MenuItem>
                        <MenuItem value="9:00 AM">9:00 AM</MenuItem>
                        <MenuItem value="10:00 AM">10:00 AM</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>End Time</InputLabel>
                      <Select
                        value="5:00 PM"
                        label="End Time"
                      >
                        <MenuItem value="4:00 PM">4:00 PM</MenuItem>
                        <MenuItem value="5:00 PM">5:00 PM</MenuItem>
                        <MenuItem value="6:00 PM">6:00 PM</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </Box>

              <Box>
                <Typography gutterBottom>Working Days</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Days of the week when automation is active
                </Typography>
                <Grid container spacing={1}>
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                    <Grid item key={day}>
                      <FormControlLabel
                        control={<Switch defaultChecked color="primary" />}
                        label={day}
                      />
                    </Grid>
                  ))}
                  {['Saturday', 'Sunday'].map((day) => (
                    <Grid item key={day}>
                      <FormControlLabel
                        control={<Switch color="primary" />}
                        label={day}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </CardContent>
            <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSaveSettings}
              >
                Save Settings
              </Button>
            </CardActions>
          </Card>
        </TabPanel>

        {/* API Keys Tab */}
        <TabPanel value={tabValue} index={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">API Keys</Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleAddApiKey}
                >
                  Add New Key
                </Button>
              </Box>

              <Typography variant="body2" color="text.secondary" paragraph>
                Manage API keys for integration with external services
              </Typography>

              <List>
                {apiKeys.map((apiKey) => (
                  <React.Fragment key={apiKey.id}>
                    <ListItem>
                      <ListItemText
                        primary={apiKey.name}
                        secondary={
                          <React.Fragment>
                            <Typography component="span" variant="body2">
                              {apiKey.key}
                            </Typography>
                            <br />
                            <Typography
                              component="span"
                              variant="body2"
                              sx={{
                                color: apiKey.status === 'active' ? 'success.main' : 'error.main',
                                fontWeight: 'medium',
                              }}
                            >
                              {apiKey.status === 'active' ? 'Active' : 'Inactive'}
                            </Typography>
                          </React.Fragment>
                        }
                      />
                      <IconButton edge="end" onClick={() => handleDeleteApiKey(apiKey.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </ListItem>
                    <Divider />
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </TabPanel>

        {/* Security Tab */}
        <TabPanel value={tabValue} index={5}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Security Settings
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Manage your account security and privacy settings
              </Typography>

              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Password
                </Typography>
                <Button variant="outlined">Change Password</Button>
              </Box>

              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Two-Factor Authentication
                </Typography>
                <FormControlLabel
                  control={<Switch color="primary" />}
                  label="Enable Two-Factor Authentication"
                />
                <Typography variant="body2" color="text.secondary">
                  Add an extra layer of security to your account
                </Typography>
              </Box>

              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Session Management
                </Typography>
                <Button variant="outlined" color="error">
                  Log Out of All Devices
                </Button>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  This will log you out from all devices except this one
                </Typography>
              </Box>

              <Box>
                <Typography variant="subtitle1" gutterBottom>
                  Data Privacy
                </Typography>
                <FormControlLabel
                  control={<Switch defaultChecked color="primary" />}
                  label="Allow usage data collection"
                />
                <Typography variant="body2" color="text.secondary">
                  We collect anonymous usage data to improve our service
                </Typography>
              </Box>
            </CardContent>
            <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSaveSettings}
              >
                Save Settings
              </Button>
            </CardActions>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" color="error" gutterBottom>
                Danger Zone
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Irreversible actions that affect your account
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <WarningIcon color="error" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="subtitle1">Delete Account</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Permanently delete your account and all associated data
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  color="error"
                  sx={{ ml: 'auto' }}
                >
                  Delete Account
                </Button>
              </Box>
            </CardContent>
          </Card>
        </TabPanel>
      </Paper>

      {/* Disconnect LinkedIn Dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
      >
        <DialogTitle>Disconnect LinkedIn Account?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to disconnect your LinkedIn account? This will stop all automated outreach campaigns and you'll need to reconnect to resume.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button onClick={confirmDisconnectLinkedIn} color="error">
            Disconnect
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Settings;