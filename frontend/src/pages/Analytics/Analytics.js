import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Tooltip,
  IconButton,
} from '@mui/material';

// Icons
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import DownloadIcon from '@mui/icons-material/Download';

// Chart components
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  ChartTooltip,
  Legend,
  Filler
);

// Sample data for charts
const generateDailyData = (days, baseValue, variance) => {
  return Array.from({ length: days }, (_, i) => {
    return Math.floor(baseValue + (Math.random() * variance * 2) - variance);
  });
};

const last30Days = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
});

const sampleCampaigns = [
  { id: 1, name: 'HR Tech Outreach', status: 'Active' },
  { id: 2, name: 'CTO Connect', status: 'Active' },
  { id: 3, name: 'Startup Founders', status: 'Active' },
  { id: 4, name: 'Marketing Directors', status: 'Completed' },
  { id: 5, name: 'FinTech Decision Makers', status: 'Paused' },
];

const sampleTimeframes = ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Year to Date', 'Custom'];

const Analytics = () => {
  const [tabValue, setTabValue] = useState(0);
  const [selectedCampaign, setSelectedCampaign] = useState('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState('Last 30 Days');

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCampaignChange = (event) => {
    setSelectedCampaign(event.target.value);
  };

  const handleTimeframeChange = (event) => {
    setSelectedTimeframe(event.target.value);
  };

  // Sample data for charts
  const connectionData = {
    labels: last30Days,
    datasets: [
      {
        label: 'Connection Requests Sent',
        data: generateDailyData(30, 20, 10),
        borderColor: '#0077B5',
        backgroundColor: 'rgba(0, 119, 181, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Connections Accepted',
        data: generateDailyData(30, 12, 6),
        borderColor: '#4caf50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const messageData = {
    labels: last30Days,
    datasets: [
      {
        label: 'Messages Sent',
        data: generateDailyData(30, 15, 8),
        borderColor: '#00a0dc',
        backgroundColor: 'rgba(0, 160, 220, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Responses Received',
        data: generateDailyData(30, 5, 3),
        borderColor: '#ff9800',
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const responseRateData = {
    labels: ['HR Tech Outreach', 'CTO Connect', 'Startup Founders', 'Marketing Directors', 'FinTech Decision Makers'],
    datasets: [
      {
        label: 'Response Rate (%)',
        data: [32, 45, 28, 36, 22],
        backgroundColor: [
          'rgba(0, 119, 181, 0.7)',
          'rgba(0, 160, 220, 0.7)',
          'rgba(76, 175, 80, 0.7)',
          'rgba(255, 152, 0, 0.7)',
          'rgba(244, 67, 54, 0.7)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const conversionData = {
    labels: ['Sent', 'Accepted', 'Responded', 'Meeting Set', 'Converted'],
    datasets: [
      {
        label: 'Conversion Funnel',
        data: [500, 325, 180, 75, 25],
        backgroundColor: [
          'rgba(0, 119, 181, 0.7)',
          'rgba(0, 160, 220, 0.7)',
          'rgba(76, 175, 80, 0.7)',
          'rgba(255, 152, 0, 0.7)',
          'rgba(244, 67, 54, 0.7)',
        ],
      },
    ],
  };

  const engagementData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Best Day to Send',
        data: [32, 45, 47, 38, 36, 20, 15],
        backgroundColor: 'rgba(0, 119, 181, 0.7)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
      },
    },
  };

  // Sample campaign performance data
  const campaignPerformance = [
    {
      id: 1,
      name: 'HR Tech Outreach',
      sent: 150,
      accepted: 87,
      responded: 42,
      meetings: 18,
      converted: 6,
      acceptRate: 58,
      responseRate: 28,
      conversionRate: 4,
      roi: 320,
      status: 'Active',
    },
    {
      id: 2,
      name: 'CTO Connect',
      sent: 200,
      accepted: 124,
      responded: 68,
      meetings: 24,
      converted: 9,
      acceptRate: 62,
      responseRate: 34,
      conversionRate: 4.5,
      roi: 450,
      status: 'Active',
    },
    {
      id: 3,
      name: 'Startup Founders',
      sent: 100,
      accepted: 52,
      responded: 28,
      meetings: 12,
      converted: 4,
      acceptRate: 52,
      responseRate: 28,
      conversionRate: 4,
      roi: 280,
      status: 'Active',
    },
    {
      id: 4,
      name: 'Marketing Directors',
      sent: 120,
      accepted: 78,
      responded: 42,
      meetings: 21,
      converted: 8,
      acceptRate: 65,
      responseRate: 35,
      conversionRate: 6.7,
      roi: 520,
      status: 'Completed',
    },
    {
      id: 5,
      name: 'FinTech Decision Makers',
      sent: 80,
      accepted: 42,
      responded: 18,
      meetings: 6,
      converted: 2,
      acceptRate: 52.5,
      responseRate: 22.5,
      conversionRate: 2.5,
      roi: 180,
      status: 'Paused',
    },
  ];

  // Calculate totals
  const totals = campaignPerformance.reduce(
    (acc, campaign) => {
      acc.sent += campaign.sent;
      acc.accepted += campaign.accepted;
      acc.responded += campaign.responded;
      acc.meetings += campaign.meetings;
      acc.converted += campaign.converted;
      return acc;
    },
    { sent: 0, accepted: 0, responded: 0, meetings: 0, converted: 0 }
  );

  const averages = {
    acceptRate: Math.round((totals.accepted / totals.sent) * 100),
    responseRate: Math.round((totals.responded / totals.sent) * 100),
    conversionRate: Math.round((totals.converted / totals.sent) * 100 * 10) / 10,
    roi: Math.round(campaignPerformance.reduce((acc, campaign) => acc + campaign.roi, 0) / campaignPerformance.length),
  };

  // Render the overview tab content
  const renderOverviewTab = () => (
    <Grid container spacing={3}>
      {/* Stats Cards */}
      <Grid item xs={12} md={3}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary">
              Connection Rate
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'baseline', mt: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {averages.acceptRate}%
              </Typography>
              <Typography 
                variant="body2" 
                color="success.main" 
                sx={{ display: 'flex', alignItems: 'center', ml: 1 }}
              >
                <TrendingUpIcon fontSize="small" sx={{ mr: 0.5 }} />
                +5%
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              vs. previous period
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary">
              Response Rate
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'baseline', mt: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {averages.responseRate}%
              </Typography>
              <Typography 
                variant="body2" 
                color="success.main" 
                sx={{ display: 'flex', alignItems: 'center', ml: 1 }}
              >
                <TrendingUpIcon fontSize="small" sx={{ mr: 0.5 }} />
                +3%
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              vs. previous period
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary">
              Conversion Rate
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'baseline', mt: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {averages.conversionRate}%
              </Typography>
              <Typography 
                variant="body2" 
                color="error.main" 
                sx={{ display: 'flex', alignItems: 'center', ml: 1 }}
              >
                <TrendingDownIcon fontSize="small" sx={{ mr: 0.5 }} />
                -1.2%
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              vs. previous period
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary">
              Avg. ROI per Campaign
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'baseline', mt: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {averages.roi}%
              </Typography>
              <Typography 
                variant="body2" 
                color="success.main" 
                sx={{ display: 'flex', alignItems: 'center', ml: 1 }}
              >
                <TrendingUpIcon fontSize="small" sx={{ mr: 0.5 }} />
                +45%
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              vs. previous period
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      {/* Connection Trends Chart */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, height: 400 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Connection Trends</Typography>
            <Tooltip title="Download CSV">
              <IconButton size="small">
                <DownloadIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box sx={{ height: 320 }}>
            <Line data={connectionData} options={chartOptions} />
          </Box>
        </Paper>
      </Grid>

      {/* Message Trends Chart */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, height: 400 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Message Engagement</Typography>
            <Tooltip title="Download CSV">
              <IconButton size="small">
                <DownloadIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box sx={{ height: 320 }}>
            <Line data={messageData} options={chartOptions} />
          </Box>
        </Paper>
      </Grid>

      {/* Response Rate by Campaign */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, height: 400 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Response Rate by Campaign</Typography>
            <Tooltip title="Response rate is calculated as the percentage of prospects who replied to your messages">
              <IconButton size="small">
                <InfoOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box sx={{ height: 320 }}>
            <Bar data={responseRateData} options={chartOptions} />
          </Box>
        </Paper>
      </Grid>

      {/* Conversion Funnel */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, height: 400 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Conversion Funnel</Typography>
            <Tooltip title="Shows the progression from initial outreach to final conversion">
              <IconButton size="small">
                <InfoOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box sx={{ height: 320, display: 'flex', justifyContent: 'center' }}>
            <Doughnut data={conversionData} options={doughnutOptions} />
          </Box>
        </Paper>
      </Grid>

      {/* Best Time to Engage */}
      <Grid item xs={12}>
        <Paper sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Best Day to Engage</Typography>
            <Tooltip title="Based on response rates across all campaigns">
              <IconButton size="small">
                <InfoOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box sx={{ height: 300 }}>
            <Bar data={engagementData} options={chartOptions} />
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );

  // Render the campaigns tab content
  const renderCampaignsTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="campaign performance table">
            <TableHead>
              <TableRow>
                <TableCell>Campaign</TableCell>
                <TableCell align="right">Sent</TableCell>
                <TableCell align="right">Accepted</TableCell>
                <TableCell align="right">Responded</TableCell>
                <TableCell align="right">Meetings</TableCell>
                <TableCell align="right">Converted</TableCell>
                <TableCell align="right">Accept Rate</TableCell>
                <TableCell align="right">Response Rate</TableCell>
                <TableCell align="right">Conversion Rate</TableCell>
                <TableCell align="right">ROI</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {campaignPerformance.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell component="th" scope="row">
                    {campaign.name}
                  </TableCell>
                  <TableCell align="right">{campaign.sent}</TableCell>
                  <TableCell align="right">{campaign.accepted}</TableCell>
                  <TableCell align="right">{campaign.responded}</TableCell>
                  <TableCell align="right">{campaign.meetings}</TableCell>
                  <TableCell align="right">{campaign.converted}</TableCell>
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ width: '100%', mr: 1 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={campaign.acceptRate} 
                          sx={{ height: 8, borderRadius: 5 }}
                        />
                      </Box>
                      <Box sx={{ minWidth: 35 }}>
                        <Typography variant="body2" color="text.secondary">{`${Math.round(
                          campaign.acceptRate,
                        )}%`}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ width: '100%', mr: 1 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={campaign.responseRate} 
                          sx={{ height: 8, borderRadius: 5 }}
                          color="secondary"
                        />
                      </Box>
                      <Box sx={{ minWidth: 35 }}>
                        <Typography variant="body2" color="text.secondary">{`${Math.round(
                          campaign.responseRate,
                        )}%`}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell align="right">{campaign.conversionRate}%</TableCell>
                  <TableCell align="right">{campaign.roi}%</TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 
                          campaign.status === 'Active' ? 'success.main' :
                          campaign.status === 'Paused' ? 'warning.main' :
                          'text.secondary',
                        fontWeight: 'medium',
                      }}
                    >
                      {campaign.status}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
              <TableRow sx={{ '& > *': { borderBottom: 'unset', fontWeight: 'bold' } }}>
                <TableCell>TOTAL / AVERAGE</TableCell>
                <TableCell align="right">{totals.sent}</TableCell>
                <TableCell align="right">{totals.accepted}</TableCell>
                <TableCell align="right">{totals.responded}</TableCell>
                <TableCell align="right">{totals.meetings}</TableCell>
                <TableCell align="right">{totals.converted}</TableCell>
                <TableCell align="right">{averages.acceptRate}%</TableCell>
                <TableCell align="right">{averages.responseRate}%</TableCell>
                <TableCell align="right">{averages.conversionRate}%</TableCell>
                <TableCell align="right">{averages.roi}%</TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom>
        Analytics
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Track and analyze your outreach performance metrics
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="analytics tabs">
          <Tab label="Overview" />
          <Tab label="Campaigns" />
          <Tab label="Messages" />
          <Tab label="Connections" />
        </Tabs>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel id="campaign-select-label">Campaign</InputLabel>
            <Select
              labelId="campaign-select-label"
              id="campaign-select"
              value={selectedCampaign}
              label="Campaign"
              onChange={handleCampaignChange}
              size="small"
            >
              <MenuItem value="all">All Campaigns</MenuItem>
              {sampleCampaigns.map((campaign) => (
                <MenuItem key={campaign.id} value={campaign.id}>
                  {campaign.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel id="timeframe-select-label">Timeframe</InputLabel>
            <Select
              labelId="timeframe-select-label"
              id="timeframe-select"
              value={selectedTimeframe}
              label="Timeframe"
              onChange={handleTimeframeChange}
              size="small"
            >
              {sampleTimeframes.map((timeframe) => (
                <MenuItem key={timeframe} value={timeframe}>
                  {timeframe}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {tabValue === 0 && renderOverviewTab()}
      {tabValue === 1 && renderCampaignsTab()}
      {tabValue === 2 && (
        <Typography variant="body1" sx={{ textAlign: 'center', py: 5 }}>
          Message analytics content will be displayed here
        </Typography>
      )}
      {tabValue === 3 && (
        <Typography variant="body1" sx={{ textAlign: 'center', py: 5 }}>
          Connection analytics content will be displayed here
        </Typography>
      )}
    </Box>
  );
};

export default Analytics;