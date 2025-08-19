import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Divider,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
  Alert,
  Snackbar,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';

// Icons
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SaveIcon from '@mui/icons-material/Save';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

// Sample template categories
const templateCategories = [
  'Connection Request',
  'Follow-up',
  'Meeting Request',
  'Introduction',
  'Congratulations',
  'Job Opportunity',
  'Partnership',
  'Custom',
];

// Sample templates
const sampleTemplates = [
  {
    id: 1,
    name: 'Basic Connection Request',
    category: 'Connection Request',
    content: 'Hi {{firstName}},\n\nI noticed your profile and I\'m impressed with your work at {{companyName}}. I\'d love to connect and learn more about what you do as {{jobTitle}}.\n\nLooking forward to connecting!\n\nBest regards,\n{{myName}}',
    variables: ['firstName', 'companyName', 'jobTitle', 'myName'],
    isDefault: true,
  },
  {
    id: 2,
    name: 'Content-Based Outreach',
    category: 'Connection Request',
    content: 'Hi {{firstName}},\n\nI just read your post about {{recentTopic}} and found it really insightful. Your point about {{specificPoint}} resonated with me.\n\nI\'d love to connect and discuss more about {{industry}} trends sometime.\n\nBest,\n{{myName}}',
    variables: ['firstName', 'recentTopic', 'specificPoint', 'industry', 'myName'],
    isDefault: false,
  },
  {
    id: 3,
    name: 'Follow-up After No Response',
    category: 'Follow-up',
    content: 'Hi {{firstName}},\n\nI hope youre doing well. I wanted to follow up on my previous message about {{previousTopic}}.\n\nI understand you\'re busy, but I\'d still love to connect and explore how {{myCompany}} might help with your {{painPoint}} challenges.\n\nWould you be open to a quick 15-minute call this week?\n\nBest regards,\n{{myName}}',
    variables: ['firstName', 'previousTopic', 'myCompany', 'painPoint', 'myName'],
    isDefault: false,
  },
  {
    id: 4,
    name: 'Mutual Connection Introduction',
    category: 'Introduction',
    content: 'Hi {{firstName}},\n\nI noticed were both connected with {{mutualConnection}}. I currently work at {{myCompany}} where we specialize in {{productDescription}}.\n\nGiven your role as {{jobTitle}}, I thought there might be some interesting ways we could collaborate.\n\nWould you be open to connecting?\n\nBest,\n{{myName}}',
    variables: ['firstName', 'mutualConnection', 'myCompany', 'productDescription', 'jobTitle', 'myName'],
    isDefault: false,
  },
  {
    id: 5,
    name: 'Event Follow-up',
    category: 'Follow-up',
    content: 'Hi {{firstName}},\n\nIt was great meeting you at {{eventName}} last week. I particularly enjoyed our conversation about {{conversationTopic}}.\n\nI\'d love to continue our discussion and explore potential synergies between our companies.\n\nAre you available for a quick call next week?\n\nBest regards,\n{{myName}}',
    variables: ['firstName', 'eventName', 'conversationTopic', 'myName'],
    isDefault: false,
  },
];

const MessageTemplates = () => {
  const [templates, setTemplates] = useState(sampleTemplates);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentTemplate, setCurrentTemplate] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [previewData, setPreviewData] = useState({
    firstName: 'Alex',
    companyName: 'TechCorp',
    jobTitle: 'CTO',
    recentTopic: 'AI implementation',
    specificPoint: 'scalability challenges',
    industry: 'SaaS',
    myName: 'Jamie',
    previousTopic: 'our AI solution',
    myCompany: 'SalesAI',
    painPoint: 'lead generation',
    mutualConnection: 'Sarah Johnson',
    productDescription: 'AI-powered sales automation',
    eventName: 'Tech Summit 2023',
    conversationTopic: 'sales automation trends',
  });
  const [selectedCategory, setSelectedCategory] = useState('All');
  const contentRef = useRef(null);

  const getNextId = () => {
    if (templates.length === 0) return 1;
    return Math.max(...templates.map(t => t.id)) + 1;
  };

  const handleOpenDialog = (template = null) => {
    if (template) {
      setCurrentTemplate({ ...template });
    } else {
      setCurrentTemplate({
        name: '',
        category: 'Custom',
        content: '',
        variables: [],
        isDefault: false,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setCurrentTemplate(null);
  };

  const handleSaveTemplate = () => {
    // Extract variables from content
    const variableRegex = /\{\{([^}]+)\}\}/g;
    const matches = [...currentTemplate.content.matchAll(variableRegex)];
    const extractedVariables = matches.map(match => match[1]);
    const uniqueVariables = [...new Set(extractedVariables)];

    const updatedTemplate = {
      ...currentTemplate,
      variables: uniqueVariables,
    };

    if (currentTemplate.id) {
      // Update existing template
      setTemplates(templates.map(template =>
        template.id === currentTemplate.id ? updatedTemplate : template
      ));
      setSnackbar({
        open: true,
        message: 'Template updated successfully!',
        severity: 'success',
      });
    } else {
      // Add new template
      const newId = getNextId();
      const newTemplate = {
        ...updatedTemplate,
        id: newId,
      };
      setTemplates([...templates, newTemplate]);
      setSnackbar({
        open: true,
        message: 'New template created successfully!',
        severity: 'success',
      });
    }

    handleCloseDialog();
  };

  const handleDeleteTemplate = (id) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      setTemplates(templates.filter(template => template.id !== id));
      setSnackbar({
        open: true,
        message: 'Template deleted successfully!',
        severity: 'success',
      });
    }
  };

  const handleDuplicateTemplate = (template) => {
    const newId = getNextId();
    const newTemplate = {
      ...template,
      id: newId,
      name: `${template.name} (Copy)`,
      isDefault: false,
    };
    setTemplates([...templates, newTemplate]);
    setSnackbar({
      open: true,
      message: 'Template duplicated successfully!',
      severity: 'success',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleGenerateAI = () => {
    // In a real app, this would call an AI service to generate a template
    setSnackbar({
      open: true,
      message: 'AI is generating a personalized template based on your campaign settings...',
      severity: 'info',
    });
    
    // Simulate AI response delay
    setTimeout(() => {
      const newId = getNextId();
      const aiGeneratedTemplate = {
        id: newId,
        name: 'AI-Generated Template',
        category: 'Custom',
        content: 'Hi {{firstName}},\n\nI noticed your impressive background in {{industry}} and your current role as {{jobTitle}} at {{companyName}}.\n\nAt {{myCompany}}, we\'ve developed a solution that helps professionals like you overcome {{painPoint}} challenges through our innovative {{productDescription}}.\n\nBased on your recent post about {{recentTopic}}, I thought you might be interested in how we\'ve helped similar companies achieve 30% better results.\n\nWould you be open to a 15-minute call to discuss how we might be able to help {{companyName}} as well?\n\nBest regards,\n{{myName}}',
        variables: ['firstName', 'industry', 'jobTitle', 'companyName', 'myCompany', 'painPoint', 'productDescription', 'recentTopic', 'myName'],
        isDefault: false,
      };
      
      setTemplates([...templates, aiGeneratedTemplate]);
      setSnackbar({
        open: true,
        message: 'AI-generated template created successfully!',
        severity: 'success',
      });
    }, 2000);
  };

  const filteredTemplates = selectedCategory === 'All'
    ? templates
    : templates.filter(template => template.category === selectedCategory);

  const renderTemplatePreview = (template) => {
    let previewContent = template.content;
    
    // Replace variables with sample data
    template.variables.forEach(variable => {
      const value = previewData[variable] || `[${variable}]`;
      previewContent = previewContent.replace(new RegExp(`\\{\\{${variable}\\}\\}`, 'g'), value);
    });
    
    return previewContent;
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom>
        Message Templates
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Create and manage personalized message templates for your LinkedIn outreach
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="category-filter-label">Filter by Category</InputLabel>
          <Select
            labelId="category-filter-label"
            id="category-filter"
            value={selectedCategory}
            label="Filter by Category"
            onChange={handleCategoryChange}
          >
            <MenuItem value="All">All Categories</MenuItem>
            {templateCategories.map((category) => (
              <MenuItem key={category} value={category}>{category}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Box>
          <Button
            variant="outlined"
            startIcon={<AutoAwesomeIcon />}
            onClick={handleGenerateAI}
            sx={{ mr: 1 }}
          >
            Generate with AI
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            New Template
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {filteredTemplates.map((template) => (
          <Grid item xs={12} md={6} key={template.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Typography variant="h6" component="div">
                    {template.name}
                    {template.isDefault && (
                      <Chip
                        label="Default"
                        size="small"
                        color="primary"
                        sx={{ ml: 1 }}
                      />
                    )}
                  </Typography>
                  <Chip label={template.category} size="small" />
                </Box>
                
                <Divider sx={{ my: 1.5 }} />
                
                <Typography variant="subtitle2" gutterBottom>
                  Template Preview:
                </Typography>
                <Paper 
                  variant="outlined" 
                  sx={{ 
                    p: 2, 
                    backgroundColor: '#f5f5f5', 
                    maxHeight: 200, 
                    overflow: 'auto',
                    whiteSpace: 'pre-line',
                    mb: 2
                  }}
                >
                  <Typography variant="body2">
                    {renderTemplatePreview(template)}
                  </Typography>
                </Paper>
                
                <Typography variant="subtitle2" gutterBottom>
                  Variables:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
                  {template.variables.map((variable) => (
                    <Chip key={variable} label={`{{${variable}}}`} size="small" />
                  ))}
                </Box>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  startIcon={<EditIcon />}
                  onClick={() => handleOpenDialog(template)}
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  startIcon={<ContentCopyIcon />}
                  onClick={() => handleDuplicateTemplate(template)}
                >
                  Duplicate
                </Button>
                {!template.isDefault && (
                  <Button
                    size="small"
                    startIcon={<DeleteIcon />}
                    color="error"
                    onClick={() => handleDeleteTemplate(template.id)}
                  >
                    Delete
                  </Button>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Template Editor Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {currentTemplate?.id ? 'Edit Template' : 'Create New Template'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 0 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Template Name"
                value={currentTemplate?.name || ''}
                onChange={(e) => setCurrentTemplate({ ...currentTemplate, name: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="template-category-label">Category</InputLabel>
                <Select
                  labelId="template-category-label"
                  value={currentTemplate?.category || 'Custom'}
                  label="Category"
                  onChange={(e) => setCurrentTemplate({ ...currentTemplate, category: e.target.value })}
                >
                  {templateCategories.map((category) => (
                    <MenuItem key={category} value={category}>{category}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2">Template Content</Typography>
                <Tooltip title="Use {{variableName}} to add personalization variables. Example: {{firstName}}, {{companyName}}">
                  <IconButton size="small">
                    <HelpOutlineIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
              <TextField
                fullWidth
                multiline
                rows={10}
                value={currentTemplate?.content || ''}
                onChange={(e) => setCurrentTemplate({ ...currentTemplate, content: e.target.value })}
                placeholder="Hi {{firstName}},\n\nI noticed your profile and..."
                variant="outlined"
                inputRef={contentRef}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Available Variables
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {Object.keys(previewData).map((variable) => (
                  <Chip 
                    key={variable} 
                    label={`{{${variable}}}`} 
                    size="small" 
                    onClick={() => {
                      if (contentRef.current) {
                        const textarea = contentRef.current;
                        const cursorPosition = textarea.selectionStart;
                        const textBefore = currentTemplate.content.substring(0, cursorPosition);
                        const textAfter = currentTemplate.content.substring(cursorPosition);
                        const insertText = `{{${variable}}}`;
                        const newContent = textBefore + insertText + textAfter;
                        setCurrentTemplate({ ...currentTemplate, content: newContent });
                        setTimeout(() => {
                          if (contentRef.current) {
                            contentRef.current.selectionStart = cursorPosition + insertText.length;
                            contentRef.current.selectionEnd = cursorPosition + insertText.length;
                            contentRef.current.focus();
                          }
                        }, 0);
                      }
                    }}
                    clickable
                  />
                ))}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Preview
              </Typography>
              <Paper 
                variant="outlined" 
                sx={{ 
                  p: 2, 
                  backgroundColor: '#f5f5f5', 
                  maxHeight: 200, 
                  overflow: 'auto',
                  whiteSpace: 'pre-line'
                }}
              >
                <Typography variant="body2">
                  {currentTemplate ? renderTemplatePreview(currentTemplate) : ''}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button 
            onClick={handleSaveTemplate} 
            variant="contained" 
            startIcon={<SaveIcon />}
            disabled={!currentTemplate?.name || !currentTemplate?.content}
          >
            Save Template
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

export default MessageTemplates;