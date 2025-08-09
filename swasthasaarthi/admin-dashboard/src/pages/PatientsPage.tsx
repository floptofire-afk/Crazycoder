import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const PatientsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Card>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Patients Management
          </Typography>
          <Typography variant="body1">
            This page will contain comprehensive patient management features including:
            - Patient registration and profile management
            - Search and filter patients
            - View patient medical history
            - Track patient visits and treatments
            - Export patient data and reports
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PatientsPage;