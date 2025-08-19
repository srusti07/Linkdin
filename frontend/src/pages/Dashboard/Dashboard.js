import React from 'react';
import { 
  Box, 
  Grid, 
  Paper, 
  Typography, 
  Card, 
  CardContent, 
  CardHeader,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';

// Icons
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import MessageIcon from '@mui/icons-material/Message';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

// Chart components
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title } from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title);

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(2),
  color: theme.palette.text.secondary,
  height: '100%',
}));

const StatCard = ({ title, value, icon, color }) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              {title}
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, fontWeight: 'bold' }}>
              {value}
            </Typography>
          </Box>
          <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
};

const Dashboard = () => {
  // Sample data for charts
  const connectionData = {
    labels: ['Accepted', 'Pending', 'Declined'],
    datasets: [
      {
        data: [65, 25, 10],
        backgroundColor: ['#4caf50', '#ff9800', '#f44336'],
        borderWidth: 0,
      },
    ],
  };

  const responseRateData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Response Rate',
        data: [12, 19, 15, 22, 25, 20, 18],
        borderColor: '#0077B5',
        backgroundColor: 'rgba(0, 119, 181, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const responseRateOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 30,
      },
    },
  };

  // Sample prospect data
  const recentProspects = [
    { name: 'Anjali Mehta', title: 'HR Manager at HirePulse', avatar: '/static/images/avatar/1.jpg', date: '2 hours ago' },
    { name: 'Raj Sharma', title: 'CTO at TechSolutions', avatar: '/static/images/avatar/2.jpg', date: '5 hours ago' },
    { name: 'Priya Singh', title: 'Head of Growth at ScaleUp', avatar: '/static/images/avatar/3.jpg', date: 'Yesterday' },
    { name: 'Vikram Patel', title: 'Founder at InnovateX', avatar: '/static/images/avatar/4.jpg', date: 'Yesterday' },
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      
      {/* Stats Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Connection Requests" 
            value="124" 
            icon={<PersonAddIcon />} 
            color="#0077B5"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Messages Sent" 
            value="87" 
            icon={<MessageIcon />} 
            color="#00a0dc"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Responses" 
            value="32" 
            icon={<CheckCircleIcon />} 
            color="#4caf50"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Response Rate" 
            value="36.8%" 
            icon={<TrendingUpIcon />} 
            color="#ff9800"
          />
        </Grid>
      </Grid>

      {/* Charts and Lists Row */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Item>
            <Typography variant="h6" gutterBottom>Connection Status</Typography>
            <Box sx={{ height: 250, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Doughnut data={connectionData} options={{ maintainAspectRatio: false }} />
            </Box>
          </Item>
        </Grid>
        <Grid item xs={12} md={8}>
          <Item>
            <Typography variant="h6" gutterBottom>Weekly Response Rate</Typography>
            <Box sx={{ height: 250 }}>
              <Line data={responseRateData} options={responseRateOptions} />
            </Box>
          </Item>
        </Grid>
        <Grid item xs={12} md={6}>
          <Item>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Recent Prospects</Typography>
              <Button variant="text" color="primary">View All</Button>
            </Box>
            <List>
              {recentProspects.map((prospect, index) => (
                <React.Fragment key={prospect.name}>
                  <ListItem alignItems="flex-start">
                    <ListItemAvatar>
                      <Avatar alt={prospect.name} src={prospect.avatar} />
                    </ListItemAvatar>
                    <ListItemText
                      primary={prospect.name}
                      secondary={
                        <React.Fragment>
                          <Typography
                            sx={{ display: 'block' }}
                            component="span"
                            variant="body2"
                            color="text.primary"
                          >
                            {prospect.title}
                          </Typography>
                          {`Added ${prospect.date}`}
                        </React.Fragment>
                      }
                    />
                  </ListItem>
                  {index < recentProspects.length - 1 && <Divider variant="inset" component="li" />}
                </React.Fragment>
              ))}
            </List>
          </Item>
        </Grid>
        <Grid item xs={12} md={6}>
          <Item>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Active Campaigns</Typography>
              <Button variant="contained" color="primary">New Campaign</Button>
            </Box>
            <List>
              <ListItem>
                <ListItemText 
                  primary="HR Tech Outreach"
                  secondary="Targeting HR Managers in 50-200 employee firms in India"
                />
                <Typography variant="body2" color="text.secondary">
                  32/100 sent
                </Typography>
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText 
                  primary="CTO Connect"
                  secondary="Reaching CTOs in US SaaS companies"
                />
                <Typography variant="body2" color="text.secondary">
                  78/150 sent
                </Typography>
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText 
                  primary="Startup Founders"
                  secondary="Connecting with founders who raised seed funding"
                />
                <Typography variant="body2" color="text.secondary">
                  12/50 sent
                </Typography>
              </ListItem>
            </List>
          </Item>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;