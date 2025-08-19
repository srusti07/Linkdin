import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput,
  Checkbox,
  ListItemText,
  Divider,
  Card,
  CardContent,
  CardActions,
  Avatar,
  IconButton,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
} from '@mui/material';

// Icons
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import MessageIcon from '@mui/icons-material/Message';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MoreVertIcon from '@mui/icons-material/MoreVert';

// Sample data
const industries = [
  'SaaS', 'EdTech', 'FinTech', 'Healthcare', 'E-commerce', 'Manufacturing',
  'Real Estate', 'Marketing', 'Consulting', 'Non-profit', 'Media', 'Other'
];

const jobRoles = [
  'CEO', 'CTO', 'CFO', 'COO', 'Head of HR', 'HR Manager', 'VP of Sales',
  'Sales Manager', 'Marketing Director', 'Growth Manager', 'Product Manager',
  'Engineering Manager', 'Founder', 'Co-founder', 'Director'
];

const companySizes = [
  '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5000+'
];

const regions = [
  'United States', 'India', 'Europe', 'United Kingdom', 'Canada', 'Australia',
  'Southeast Asia', 'Middle East', 'Latin America', 'Africa', 'Global'
];

const triggers = [
  'Job change', 'New funding', 'Company growth', 'Hiring post',
  'Industry event', 'Product launch', 'Company news', 'Work anniversary'
];

// Sample prospect data
const sampleProspects = [
  {
    id: 1,
    name: 'Anjali Mehta',
    title: 'HR Manager',
    company: 'HirePulse',
    industry: 'SaaS',
    location: 'Mumbai, India',
    companySize: '51-200',
    connectionDegree: '2nd',
    recentActivity: 'Posted about hybrid hiring models',
    profileUrl: 'https://linkedin.com/in/anjali-mehta',
    avatar: '/static/images/avatar/1.jpg',
    saved: false,
  },
  {
    id: 2,
    name: 'Raj Sharma',
    title: 'CTO',
    company: 'TechSolutions',
    industry: 'SaaS',
    location: 'Bangalore, India',
    companySize: '51-200',
    connectionDegree: '2nd',
    recentActivity: 'Commented on AI implementation strategies',
    profileUrl: 'https://linkedin.com/in/raj-sharma',
    avatar: '/static/images/avatar/2.jpg',
    saved: true,
  },
  {
    id: 3,
    name: 'Priya Singh',
    title: 'Head of Growth',
    company: 'ScaleUp',
    industry: 'Marketing',
    location: 'Delhi, India',
    companySize: '11-50',
    connectionDegree: '3rd',
    recentActivity: 'Shared article on customer acquisition',
    profileUrl: 'https://linkedin.com/in/priya-singh',
    avatar: '/static/images/avatar/3.jpg',
    saved: false,
  },
  {
    id: 4,
    name: 'Vikram Patel',
    title: 'Founder & CEO',
    company: 'InnovateX',
    industry: 'FinTech',
    location: 'Pune, India',
    companySize: '11-50',
    connectionDegree: '2nd',
    recentActivity: 'Announced seed funding round',
    profileUrl: 'https://linkedin.com/in/vikram-patel',
    avatar: '/static/images/avatar/4.jpg',
    saved: false,
  },
  {
    id: 5,
    name: 'Neha Gupta',
    title: 'HR Director',
    company: 'GlobalTech',
    industry: 'IT Services',
    location: 'Hyderabad, India',
    companySize: '201-500',
    connectionDegree: '3rd',
    recentActivity: 'Posted job openings for tech roles',
    profileUrl: 'https://linkedin.com/in/neha-gupta',
    avatar: '/static/images/avatar/5.jpg',
    saved: true,
  },
  {
    id: 6,
    name: 'Arjun Reddy',
    title: 'Product Manager',
    company: 'CloudWave',
    industry: 'SaaS',
    location: 'Chennai, India',
    companySize: '51-200',
    connectionDegree: '2nd',
    recentActivity: 'Shared insights on product-led growth',
    profileUrl: 'https://linkedin.com/in/arjun-reddy',
    avatar: '/static/images/avatar/6.jpg',
    saved: false,
  },
];

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const ProspectFinder = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [selectedJobRoles, setSelectedJobRoles] = useState([]);
  const [selectedCompanySizes, setSelectedCompanySizes] = useState([]);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [selectedTriggers, setSelectedTriggers] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [prospects, setProspects] = useState(sampleProspects);
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'table'
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleIndustryChange = (event) => {
    setSelectedIndustries(event.target.value);
  };

  const handleJobRoleChange = (event) => {
    setSelectedJobRoles(event.target.value);
  };

  const handleCompanySizeChange = (event) => {
    setSelectedCompanySizes(event.target.value);
  };

  const handleRegionChange = (event) => {
    setSelectedRegions(event.target.value);
  };

  const handleTriggerChange = (event) => {
    setSelectedTriggers(event.target.value);
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const handleSearch = () => {
    // In a real app, this would call an API with the search parameters
    console.log('Searching with:', {
      query: searchQuery,
      industries: selectedIndustries,
      jobRoles: selectedJobRoles,
      companySizes: selectedCompanySizes,
      regions: selectedRegions,
      triggers: selectedTriggers,
    });
    
    // For demo purposes, we'll just filter the sample data
    let filtered = [...sampleProspects];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(prospect => 
        prospect.name.toLowerCase().includes(query) ||
        prospect.title.toLowerCase().includes(query) ||
        prospect.company.toLowerCase().includes(query)
      );
    }
    
    if (selectedIndustries.length > 0) {
      filtered = filtered.filter(prospect => 
        selectedIndustries.includes(prospect.industry)
      );
    }
    
    if (selectedJobRoles.length > 0) {
      filtered = filtered.filter(prospect => 
        selectedJobRoles.some(role => prospect.title.includes(role))
      );
    }
    
    if (selectedCompanySizes.length > 0) {
      filtered = filtered.filter(prospect => 
        selectedCompanySizes.includes(prospect.companySize)
      );
    }
    
    if (selectedRegions.length > 0) {
      filtered = filtered.filter(prospect => 
        selectedRegions.some(region => prospect.location.includes(region))
      );
    }
    
    setProspects(filtered);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedIndustries([]);
    setSelectedJobRoles([]);
    setSelectedCompanySizes([]);
    setSelectedRegions([]);
    setSelectedTriggers([]);
    setProspects(sampleProspects);
  };

  const toggleSaved = (id) => {
    setProspects(prospects.map(prospect => 
      prospect.id === id ? { ...prospect, saved: !prospect.saved } : prospect
    ));
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const renderProspectCards = () => {
    return prospects.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((prospect) => (
      <Grid item xs={12} sm={6} md={4} key={prospect.id}>
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <CardContent sx={{ flexGrow: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar src={prospect.avatar} alt={prospect.name} sx={{ width: 56, height: 56, mr: 2 }} />
                <Box>
                  <Typography variant="h6" component="div">
                    {prospect.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {prospect.title} at {prospect.company}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {prospect.location} • {prospect.connectionDegree}
                  </Typography>
                </Box>
              </Box>
              <IconButton onClick={() => toggleSaved(prospect.id)}>
                {prospect.saved ? <BookmarkIcon color="primary" /> : <BookmarkBorderIcon />}
              </IconButton>
            </Box>
            
            <Divider sx={{ my: 1.5 }} />
            
            <Typography variant="subtitle2" gutterBottom>
              Company Details
            </Typography>
            <Box sx={{ mb: 1.5 }}>
              <Chip label={prospect.industry} size="small" sx={{ mr: 1, mb: 1 }} />
              <Chip label={prospect.companySize + ' employees'} size="small" sx={{ mb: 1 }} />
            </Box>
            
            <Typography variant="subtitle2" gutterBottom>
              Recent Activity
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              {prospect.recentActivity}
            </Typography>
          </CardContent>
          
          <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
            <Button 
              variant="outlined" 
              size="small" 
              startIcon={<PersonAddIcon />}
            >
              Connect
            </Button>
            <Button 
              variant="contained" 
              size="small" 
              startIcon={<MessageIcon />}
            >
              Message
            </Button>
            <Tooltip title="View LinkedIn Profile">
              <IconButton 
                color="primary" 
                component="a" 
                href={prospect.profileUrl} 
                target="_blank"
              >
                <LinkedInIcon />
              </IconButton>
            </Tooltip>
          </CardActions>
        </Card>
      </Grid>
    ));
  };

  const renderProspectTable = () => {
    return (
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="prospects table">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>Industry</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Recent Activity</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prospects.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((prospect) => (
                <TableRow key={prospect.id}>
                  <TableCell component="th" scope="row">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar src={prospect.avatar} alt={prospect.name} sx={{ mr: 2, width: 40, height: 40 }} />
                      <Typography>{prospect.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{prospect.title}</TableCell>
                  <TableCell>{prospect.company}</TableCell>
                  <TableCell>{prospect.industry}</TableCell>
                  <TableCell>{prospect.location}</TableCell>
                  <TableCell>{prospect.recentActivity}</TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      <Tooltip title="Connect">
                        <IconButton size="small">
                          <PersonAddIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Message">
                        <IconButton size="small" color="primary">
                          <MessageIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={prospect.saved ? 'Unsave' : 'Save'}>
                        <IconButton size="small" onClick={() => toggleSaved(prospect.id)}>
                          {prospect.saved ? <BookmarkIcon color="primary" fontSize="small" /> : <BookmarkBorderIcon fontSize="small" />}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="View Profile">
                        <IconButton 
                          size="small" 
                          component="a" 
                          href={prospect.profileUrl} 
                          target="_blank"
                        >
                          <LinkedInIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={prospects.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Grid>
    );
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom>
        Prospect Finder
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Find and connect with potential prospects based on your criteria
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Search by name, title, or company"
              variant="outlined"
              value={searchQuery}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<FilterListIcon />}
                onClick={toggleFilters}
                sx={{ flexGrow: { xs: 1, md: 0 } }}
              >
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<SearchIcon />}
                onClick={handleSearch}
                sx={{ flexGrow: { xs: 1, md: 0 } }}
              >
                Search
              </Button>
              <Button
                variant="text"
                onClick={handleReset}
                sx={{ flexGrow: { xs: 1, md: 0 } }}
              >
                Reset
              </Button>
            </Box>
          </Grid>

          {showFilters && (
            <>
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle1" gutterBottom>
                  Filters
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel id="industry-label">Industry</InputLabel>
                  <Select
                    labelId="industry-label"
                    id="industry-select"
                    multiple
                    value={selectedIndustries}
                    onChange={handleIndustryChange}
                    input={<OutlinedInput label="Industry" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} size="small" />
                        ))}
                      </Box>
                    )}
                    MenuProps={MenuProps}
                  >
                    {industries.map((industry) => (
                      <MenuItem key={industry} value={industry}>
                        <Checkbox checked={selectedIndustries.indexOf(industry) > -1} />
                        <ListItemText primary={industry} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel id="job-role-label">Job Role</InputLabel>
                  <Select
                    labelId="job-role-label"
                    id="job-role-select"
                    multiple
                    value={selectedJobRoles}
                    onChange={handleJobRoleChange}
                    input={<OutlinedInput label="Job Role" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} size="small" />
                        ))}
                      </Box>
                    )}
                    MenuProps={MenuProps}
                  >
                    {jobRoles.map((role) => (
                      <MenuItem key={role} value={role}>
                        <Checkbox checked={selectedJobRoles.indexOf(role) > -1} />
                        <ListItemText primary={role} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel id="company-size-label">Company Size</InputLabel>
                  <Select
                    labelId="company-size-label"
                    id="company-size-select"
                    multiple
                    value={selectedCompanySizes}
                    onChange={handleCompanySizeChange}
                    input={<OutlinedInput label="Company Size" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} size="small" />
                        ))}
                      </Box>
                    )}
                    MenuProps={MenuProps}
                  >
                    {companySizes.map((size) => (
                      <MenuItem key={size} value={size}>
                        <Checkbox checked={selectedCompanySizes.indexOf(size) > -1} />
                        <ListItemText primary={size} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel id="region-label">Region</InputLabel>
                  <Select
                    labelId="region-label"
                    id="region-select"
                    multiple
                    value={selectedRegions}
                    onChange={handleRegionChange}
                    input={<OutlinedInput label="Region" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} size="small" />
                        ))}
                      </Box>
                    )}
                    MenuProps={MenuProps}
                  >
                    {regions.map((region) => (
                      <MenuItem key={region} value={region}>
                        <Checkbox checked={selectedRegions.indexOf(region) > -1} />
                        <ListItemText primary={region} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="trigger-label">Triggers</InputLabel>
                  <Select
                    labelId="trigger-label"
                    id="trigger-select"
                    multiple
                    value={selectedTriggers}
                    onChange={handleTriggerChange}
                    input={<OutlinedInput label="Triggers" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} size="small" />
                        ))}
                      </Box>
                    )}
                    MenuProps={MenuProps}
                  >
                    {triggers.map((trigger) => (
                      <MenuItem key={trigger} value={trigger}>
                        <Checkbox checked={selectedTriggers.indexOf(trigger) > -1} />
                        <ListItemText primary={trigger} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </>
          )}
        </Grid>
      </Paper>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">
          {prospects.length} Prospects Found
        </Typography>
        <Box>
          <Button
            variant={viewMode === 'card' ? 'contained' : 'outlined'}
            size="small"
            onClick={() => setViewMode('card')}
            sx={{ mr: 1 }}
          >
            Card View
          </Button>
          <Button
            variant={viewMode === 'table' ? 'contained' : 'outlined'}
            size="small"
            onClick={() => setViewMode('table')}
          >
            Table View
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {viewMode === 'card' ? renderProspectCards() : renderProspectTable()}
      </Grid>

      {viewMode === 'card' && (
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
          <TablePagination
            component="div"
            count={prospects.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[6, 12, 24]}
          />
        </Box>
      )}
    </Box>
  );
};

export default ProspectFinder;