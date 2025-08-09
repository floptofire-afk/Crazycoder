import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Autocomplete,
  Chip,
  Divider,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  LocalHospital,
  ArrowBack,
  Add,
  Delete,
  Save,
  Person,
  Assignment,
  LocalPharmacy,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';

interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  aadhaar: string;
  mobileNumber: string;
  address: string;
  medicalHistory: string[];
  appointmentTime: string;
  symptoms: string;
}

const PrescriptionPage: React.FC = () => {
  const { doctor } = useAuth();
  const navigate = useNavigate();
  const { patientId } = useParams<{ patientId: string }>();
  const [diagnosis, setDiagnosis] = useState('');
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [instructions, setInstructions] = useState('');
  const [openMedicineDialog, setOpenMedicineDialog] = useState(false);
  const [currentMedicine, setCurrentMedicine] = useState<Partial<Medicine>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Mock patient data - in real app, this would be fetched based on patientId
  const patient: Patient = {
    id: patientId || 'PAT_001',
    name: 'Rajesh Kumar',
    age: 35,
    gender: 'male',
    aadhaar: '1234 5678 9012',
    mobileNumber: '9876543210',
    address: 'Village Rampur, Block Sadar, District Meerut, UP - 250001',
    medicalHistory: ['Diabetes Type 2', 'Hypertension', 'Previous COVID-19'],
    appointmentTime: '09:30 AM',
    symptoms: 'Fever, headache, body pain',
  };

  // Mock medicine database for autocomplete
  const medicineDatabase = [
    'Paracetamol 500mg',
    'Aspirin 75mg',
    'Metformin 500mg',
    'Amlodipine 5mg',
    'Lisinopril 10mg',
    'Atorvastatin 20mg',
    'Omeprazole 20mg',
    'Cetirizine 10mg',
    'Amoxicillin 500mg',
    'Azithromycin 250mg',
    'Ibuprofen 400mg',
    'Diclofenac 50mg',
    'Insulin Glargine',
    'Metoprolol 25mg',
    'Losartan 50mg',
  ];

  const frequencyOptions = [
    'Once daily',
    'Twice daily',
    'Three times daily',
    'Four times daily',
    'Every 8 hours',
    'Every 12 hours',
    'As needed',
    'Before meals',
    'After meals',
  ];

  const durationOptions = [
    '3 days',
    '5 days',
    '7 days',
    '10 days',
    '14 days',
    '21 days',
    '1 month',
    '2 months',
    '3 months',
    'Ongoing',
  ];

  const handleAddMedicine = () => {
    setCurrentMedicine({});
    setOpenMedicineDialog(true);
  };

  const handleEditMedicine = (medicine: Medicine) => {
    setCurrentMedicine(medicine);
    setOpenMedicineDialog(true);
  };

  const handleDeleteMedicine = (medicineId: string) => {
    setMedicines(prev => prev.filter(m => m.id !== medicineId));
  };

  const handleSaveMedicine = () => {
    if (!currentMedicine.name || !currentMedicine.dosage || !currentMedicine.frequency || !currentMedicine.duration) {
      return;
    }

    const medicine: Medicine = {
      id: currentMedicine.id || Date.now().toString(),
      name: currentMedicine.name,
      dosage: currentMedicine.dosage,
      frequency: currentMedicine.frequency,
      duration: currentMedicine.duration,
      instructions: currentMedicine.instructions,
    };

    if (currentMedicine.id) {
      // Edit existing medicine
      setMedicines(prev => prev.map(m => m.id === medicine.id ? medicine : m));
    } else {
      // Add new medicine
      setMedicines(prev => [...prev, medicine]);
    }

    setOpenMedicineDialog(false);
    setCurrentMedicine({});
  };

  const handleSavePrescription = async () => {
    if (!diagnosis.trim()) {
      alert('Please enter a diagnosis');
      return;
    }

    if (medicines.length === 0) {
      alert('Please add at least one medicine');
      return;
    }

    setLoading(true);
    try {
      // Mock API call to save prescription
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock blockchain hash generation
      const blockchainHash = `0x${Math.random().toString(16).substr(2, 64)}`;
      
      console.log('Prescription saved:', {
        patientId: patient.id,
        doctorId: doctor?.id,
        diagnosis,
        medicines,
        instructions,
        blockchainHash,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Error saving prescription:', error);
      alert('Failed to save prescription. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* App Bar */}
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate('/dashboard')}
            sx={{ mr: 2 }}
          >
            <ArrowBack />
          </IconButton>
          <LocalHospital sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Create Prescription
          </Typography>
          <Typography variant="body2">
            Dr. {doctor?.name}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {success && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Prescription saved successfully! Redirecting to dashboard...
          </Alert>
        )}

        <Grid container spacing={3}>
          {/* Patient Information */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Person sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">Patient Information</Typography>
                </Box>
                
                <Typography variant="subtitle1" gutterBottom>
                  <strong>{patient.name}</strong>
                </Typography>
                
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Age: {patient.age} years | Gender: {patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}
                </Typography>
                
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Aadhaar: {patient.aadhaar}
                </Typography>
                
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Mobile: {patient.mobileNumber}
                </Typography>
                
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Address: {patient.address}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" gutterBottom>
                  <strong>Current Symptoms:</strong>
                </Typography>
                <Typography variant="body2" gutterBottom>
                  {patient.symptoms}
                </Typography>

                <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                  <strong>Medical History:</strong>
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {patient.medicalHistory.map((condition, index) => (
                    <Chip key={index} label={condition} size="small" variant="outlined" />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Prescription Form */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Assignment sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">Prescription Details</Typography>
                </Box>

                {/* Diagnosis */}
                <TextField
                  fullWidth
                  label="Diagnosis"
                  multiline
                  rows={3}
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Enter your diagnosis based on examination and symptoms..."
                  sx={{ mb: 3 }}
                  required
                />

                {/* Medicines */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">
                    <LocalPharmacy sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Medicines
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={handleAddMedicine}
                    size="small"
                  >
                    Add Medicine
                  </Button>
                </Box>

                {medicines.length > 0 ? (
                  <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Medicine</TableCell>
                          <TableCell>Dosage</TableCell>
                          <TableCell>Frequency</TableCell>
                          <TableCell>Duration</TableCell>
                          <TableCell>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {medicines.map((medicine) => (
                          <TableRow key={medicine.id}>
                            <TableCell>{medicine.name}</TableCell>
                            <TableCell>{medicine.dosage}</TableCell>
                            <TableCell>{medicine.frequency}</TableCell>
                            <TableCell>{medicine.duration}</TableCell>
                            <TableCell>
                              <IconButton
                                size="small"
                                onClick={() => handleEditMedicine(medicine)}
                                sx={{ mr: 1 }}
                              >
                                <Assignment />
                              </IconButton>
                              <IconButton
                                size="small"
                                onClick={() => handleDeleteMedicine(medicine.id)}
                                color="error"
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Paper variant="outlined" sx={{ p: 3, mb: 3, textAlign: 'center' }}>
                    <Typography variant="body2" color="textSecondary">
                      No medicines added yet. Click "Add Medicine" to start prescribing.
                    </Typography>
                  </Paper>
                )}

                {/* Instructions */}
                <TextField
                  fullWidth
                  label="Additional Instructions"
                  multiline
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Any additional instructions for the patient (diet, lifestyle, follow-up, etc.)"
                  sx={{ mb: 3 }}
                />

                {/* Save Button */}
                <Button
                  variant="contained"
                  size="large"
                  startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                  onClick={handleSavePrescription}
                  disabled={loading || !diagnosis.trim() || medicines.length === 0}
                  sx={{ width: '100%' }}
                >
                  {loading ? 'Saving Prescription...' : 'Save Prescription'}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Medicine Dialog */}
      <Dialog open={openMedicineDialog} onClose={() => setOpenMedicineDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {currentMedicine.id ? 'Edit Medicine' : 'Add Medicine'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <Autocomplete
                options={medicineDatabase}
                value={currentMedicine.name || ''}
                onChange={(_, newValue) => setCurrentMedicine(prev => ({ ...prev, name: newValue || '' }))}
                renderInput={(params) => (
                  <TextField {...params} label="Medicine Name" required fullWidth />
                )}
                freeSolo
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Dosage"
                value={currentMedicine.dosage || ''}
                onChange={(e) => setCurrentMedicine(prev => ({ ...prev, dosage: e.target.value }))}
                placeholder="e.g., 500mg, 1 tablet"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Autocomplete
                options={frequencyOptions}
                value={currentMedicine.frequency || ''}
                onChange={(_, newValue) => setCurrentMedicine(prev => ({ ...prev, frequency: newValue || '' }))}
                renderInput={(params) => (
                  <TextField {...params} label="Frequency" required />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Autocomplete
                options={durationOptions}
                value={currentMedicine.duration || ''}
                onChange={(_, newValue) => setCurrentMedicine(prev => ({ ...prev, duration: newValue || '' }))}
                renderInput={(params) => (
                  <TextField {...params} label="Duration" required />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Special Instructions"
                value={currentMedicine.instructions || ''}
                onChange={(e) => setCurrentMedicine(prev => ({ ...prev, instructions: e.target.value }))}
                placeholder="e.g., Take after meals, Avoid alcohol"
                multiline
                rows={2}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenMedicineDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleSaveMedicine} 
            variant="contained"
            disabled={!currentMedicine.name || !currentMedicine.dosage || !currentMedicine.frequency || !currentMedicine.duration}
          >
            {currentMedicine.id ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PrescriptionPage;