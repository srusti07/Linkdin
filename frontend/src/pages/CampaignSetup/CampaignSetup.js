import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Button,
  Paper,
  Grid,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip,
  OutlinedInput,
  FormHelperText,
  Card,
  CardContent,
  CardHeader,
  Divider,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

// Form validation
import { useFormik } from 'formik';
import * as Yup from 'yup';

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

const outreachGoals = [
  'Book a demo', 'Schedule a call', 'Hire talent', 'Partnership opportunity',
  'Investment pitch', 'Product feedback', 'Networking'
];

const brandVoices = [
  'Formal', 'Professional', 'Friendly', 'Enthusiastic', 'Conversational',
  'Technical', 'Educational', 'Persuasive'
];

const triggers = [
  'Job change', 'New funding', 'Company growth', 'Hiring post',
  'Industry event', 'Product launch', 'Company news', 'Work anniversary'
];

function getSteps() {
  return ['Campaign Details', 'Target Audience', 'Messaging', 'Review & Launch'];
}

const CampaignSetup = () => {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const steps = getSteps();

  const validationSchema = Yup.object({
    campaignName: Yup.string().required('Campaign name is required'),
    productDescription: Yup.string().required('Product description is required'),
    targetIndustries: Yup.array().min(1, 'Select at least one industry'),
    targetJobRoles: Yup.array().min(1, 'Select at least one job role'),
    companySizes: Yup.array().min(1, 'Select at least one company size'),
    regions: Yup.array().min(1, 'Select at least one region'),
    outreachGoal: Yup.string().required('Outreach goal is required'),
    brandVoice: Yup.array().min(1, 'Select at least one brand voice'),
    messageTemplate: Yup.string().required('Message template is required'),
  });

  const formik = useFormik({
    initialValues: {
      campaignName: '',
      productDescription: '',
      targetIndustries: [],
      targetJobRoles: [],
      companySizes: [],
      regions: [],
      outreachGoal: '',
      brandVoice: [],
      triggers: [],
      messageTemplate: '',
      followUpTemplate: '',
      dailyLimit: 20,
      totalProspects: 100,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log('Form submitted:', values);
      // Here you would typically send the data to your backend
      alert('Campaign created successfully!');
    },
  });

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      formik.handleSubmit();
    } else {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="campaignName"
                name="campaignName"
                label="Campaign Name"
                value={formik.values.campaignName}
                onChange={formik.handleChange}
                error={formik.touched.campaignName && Boolean(formik.errors.campaignName)}
                helperText={formik.touched.campaignName && formik.errors.campaignName}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="productDescription"
                name="productDescription"
                label="Product/Service Description"
                multiline
                rows={4}
                value={formik.values.productDescription}
                onChange={formik.handleChange}
                error={formik.touched.productDescription && Boolean(formik.errors.productDescription)}
                helperText={formik.touched.productDescription && formik.errors.productDescription}
                placeholder="Describe what you're offering and its key benefits"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id="outreachGoal-label">Outreach Goal</InputLabel>
                <Select
                  labelId="outreachGoal-label"
                  id="outreachGoal"
                  name="outreachGoal"
                  value={formik.values.outreachGoal}
                  onChange={formik.handleChange}
                  error={formik.touched.outreachGoal && Boolean(formik.errors.outreachGoal)}
                >
                  {outreachGoals.map((goal) => (
                    <MenuItem key={goal} value={goal}>
                      {goal}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.outreachGoal && formik.errors.outreachGoal && (
                  <FormHelperText error>{formik.errors.outreachGoal}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id="brandVoice-label">Brand Voice</InputLabel>
                <Select
                  labelId="brandVoice-label"
                  id="brandVoice"
                  name="brandVoice"
                  multiple
                  value={formik.values.brandVoice}
                  onChange={formik.handleChange}
                  input={<OutlinedInput id="select-multiple-chip" label="Brand Voice" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}
                  error={formik.touched.brandVoice && Boolean(formik.errors.brandVoice)}
                >
                  {brandVoices.map((voice) => (
                    <MenuItem key={voice} value={voice}>
                      {voice}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.brandVoice && formik.errors.brandVoice && (
                  <FormHelperText error>{formik.errors.brandVoice}</FormHelperText>
                )}
              </FormControl>
            </Grid>
          </Grid>
        );
      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id="targetIndustries-label">Target Industries</InputLabel>
                <Select
                  labelId="targetIndustries-label"
                  id="targetIndustries"
                  name="targetIndustries"
                  multiple
                  value={formik.values.targetIndustries}
                  onChange={formik.handleChange}
                  input={<OutlinedInput id="select-multiple-chip" label="Target Industries" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}
                  error={formik.touched.targetIndustries && Boolean(formik.errors.targetIndustries)}
                >
                  {industries.map((industry) => (
                    <MenuItem key={industry} value={industry}>
                      {industry}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.targetIndustries && formik.errors.targetIndustries && (
                  <FormHelperText error>{formik.errors.targetIndustries}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id="targetJobRoles-label">Target Job Roles</InputLabel>
                <Select
                  labelId="targetJobRoles-label"
                  id="targetJobRoles"
                  name="targetJobRoles"
                  multiple
                  value={formik.values.targetJobRoles}
                  onChange={formik.handleChange}
                  input={<OutlinedInput id="select-multiple-chip" label="Target Job Roles" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}
                  error={formik.touched.targetJobRoles && Boolean(formik.errors.targetJobRoles)}
                >
                  {jobRoles.map((role) => (
                    <MenuItem key={role} value={role}>
                      {role}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.targetJobRoles && formik.errors.targetJobRoles && (
                  <FormHelperText error>{formik.errors.targetJobRoles}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id="companySizes-label">Company Sizes</InputLabel>
                <Select
                  labelId="companySizes-label"
                  id="companySizes"
                  name="companySizes"
                  multiple
                  value={formik.values.companySizes}
                  onChange={formik.handleChange}
                  input={<OutlinedInput id="select-multiple-chip" label="Company Sizes" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}
                  error={formik.touched.companySizes && Boolean(formik.errors.companySizes)}
                >
                  {companySizes.map((size) => (
                    <MenuItem key={size} value={size}>
                      {size}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.companySizes && formik.errors.companySizes && (
                  <FormHelperText error>{formik.errors.companySizes}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id="regions-label">Regions/Locations</InputLabel>
                <Select
                  labelId="regions-label"
                  id="regions"
                  name="regions"
                  multiple
                  value={formik.values.regions}
                  onChange={formik.handleChange}
                  input={<OutlinedInput id="select-multiple-chip" label="Regions/Locations" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}
                  error={formik.touched.regions && Boolean(formik.errors.regions)}
                >
                  {regions.map((region) => (
                    <MenuItem key={region} value={region}>
                      {region}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.regions && formik.errors.regions && (
                  <FormHelperText error>{formik.errors.regions}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel id="triggers-label">Optional Triggers</InputLabel>
                <Select
                  labelId="triggers-label"
                  id="triggers"
                  name="triggers"
                  multiple
                  value={formik.values.triggers}
                  onChange={formik.handleChange}
                  input={<OutlinedInput id="select-multiple-chip" label="Optional Triggers" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}
                >
                  {triggers.map((trigger) => (
                    <MenuItem key={trigger} value={trigger}>
                      {trigger}
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText>Select events that should trigger outreach</FormHelperText>
              </FormControl>
            </Grid>
          </Grid>
        );
      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="messageTemplate"
                name="messageTemplate"
                label="Connection Message Template"
                multiline
                rows={6}
                value={formik.values.messageTemplate}
                onChange={formik.handleChange}
                error={formik.touched.messageTemplate && Boolean(formik.errors.messageTemplate)}
                helperText={
                  (formik.touched.messageTemplate && formik.errors.messageTemplate) ||
                  'Use {{firstName}}, {{companyName}}, {{jobTitle}} as placeholders for personalization'
                }
                placeholder="Hi {{firstName}},\n\nI noticed your work at {{companyName}} and was particularly impressed with..."
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="followUpTemplate"
                name="followUpTemplate"
                label="Follow-up Message Template (Optional)"
                multiline
                rows={4}
                value={formik.values.followUpTemplate}
                onChange={formik.handleChange}
                helperText="This message will be sent if there's no response to the initial connection"
                placeholder="Hi {{firstName}},\n\nJust following up on my previous message..."
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="dailyLimit"
                name="dailyLimit"
                label="Daily Connection Limit"
                type="number"
                InputProps={{ inputProps: { min: 1, max: 100 } }}
                value={formik.values.dailyLimit}
                onChange={formik.handleChange}
                helperText="Recommended: 20-30 per day to avoid LinkedIn restrictions"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="totalProspects"
                name="totalProspects"
                label="Total Prospects to Contact"
                type="number"
                InputProps={{ inputProps: { min: 1 } }}
                value={formik.values.totalProspects}
                onChange={formik.handleChange}
              />
            </Grid>
          </Grid>
        );
      case 3:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardHeader title="Campaign Summary" />
                <Divider />
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">Campaign Name</Typography>
                      <Typography variant="body1">{formik.values.campaignName}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">Outreach Goal</Typography>
                      <Typography variant="body1">{formik.values.outreachGoal}</Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="subtitle2" color="text.secondary">Product/Service Description</Typography>
                      <Typography variant="body1">{formik.values.productDescription}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">Target Industries</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {formik.values.targetIndustries.map((industry) => (
                          <Chip key={industry} label={industry} size="small" />
                        ))}
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">Target Job Roles</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {formik.values.targetJobRoles.map((role) => (
                          <Chip key={role} label={role} size="small" />
                        ))}
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">Company Sizes</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {formik.values.companySizes.map((size) => (
                          <Chip key={size} label={size} size="small" />
                        ))}
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">Regions</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {formik.values.regions.map((region) => (
                          <Chip key={region} label={region} size="small" />
                        ))}
                      </Box>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="subtitle2" color="text.secondary">Message Preview</Typography>
                      <Paper variant="outlined" sx={{ p: 2, mt: 1, backgroundColor: '#f5f5f5' }}>
                        <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                          {formik.values.messageTemplate
                            .replace('{{firstName}}', 'Alex')
                            .replace('{{companyName}}', 'TechCorp')
                            .replace('{{jobTitle}}', 'CTO')}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">Daily Limit</Typography>
                      <Typography variant="body1">{formik.values.dailyLimit} connections/day</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">Total Campaign Size</Typography>
                      <Typography variant="body1">{formik.values.totalProspects} prospects</Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="subtitle2" color="text.secondary">Estimated Duration</Typography>
                      <Typography variant="body1">
                        {Math.ceil(formik.values.totalProspects / formik.values.dailyLimit)} days
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom>
        Campaign Setup
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Create a new outreach campaign by filling out the details below
      </Typography>

      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Paper sx={{ p: 3, mb: 3 }}>
        {getStepContent(activeStep)}
      </Paper>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          sx={{ mr: 1 }}
        >
          Back
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleNext}
        >
          {activeStep === steps.length - 1 ? 'Launch Campaign' : 'Next'}
        </Button>
      </Box>
    </Box>
  );
};

export default CampaignSetup;