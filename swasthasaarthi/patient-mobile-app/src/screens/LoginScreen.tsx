import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  useTheme,
  HelperText,
  ActivityIndicator,
} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {RootStackParamList} from '../navigation/AppNavigator';
import {spacing} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

interface FormData {
  aadhaarNumber: string;
  mobileNumber: string;
  otp: string;
}

interface FormErrors {
  aadhaarNumber?: string;
  mobileNumber?: string;
  otp?: string;
}

const LoginScreen: React.FC<Props> = ({navigation}) => {
  const theme = useTheme();
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    aadhaarNumber: '',
    mobileNumber: '',
    otp: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateAadhaar = (aadhaar: string): boolean => {
    const cleaned = aadhaar.replace(/\s/g, '');
    return cleaned.length === 12 && /^\d{12}$/.test(cleaned);
  };

  const validateMobile = (mobile: string): boolean => {
    const cleaned = mobile.replace(/\s/g, '');
    return /^[6-9]\d{9}$/.test(cleaned);
  };

  const formatAadhaar = (value: string): string => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
    return formatted.length > 14 ? formatted.substring(0, 14) : formatted;
  };

  const formatMobile = (value: string): string => {
    const cleaned = value.replace(/\s/g, '');
    return cleaned.length > 10 ? cleaned.substring(0, 10) : cleaned;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    let formattedValue = value;
    
    if (field === 'aadhaarNumber') {
      formattedValue = formatAadhaar(value);
    } else if (field === 'mobileNumber') {
      formattedValue = formatMobile(value);
    }

    setFormData(prev => ({...prev, [field]: formattedValue}));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({...prev, [field]: undefined}));
    }
  };

  const validateCredentials = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.aadhaarNumber.trim()) {
      newErrors.aadhaarNumber = 'Aadhaar number is required';
    } else if (!validateAadhaar(formData.aadhaarNumber)) {
      newErrors.aadhaarNumber = 'Please enter a valid 12-digit Aadhaar number';
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!validateMobile(formData.mobileNumber)) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateOTP = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.otp.trim()) {
      newErrors.otp = 'OTP is required';
    } else if (formData.otp.length !== 6) {
      newErrors.otp = 'Please enter a valid 6-digit OTP';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOTP = async () => {
    if (!validateCredentials()) return;

    setLoading(true);
    try {
      // Mock OTP sending - in real implementation, this would call Firebase Auth
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate mock OTP for demo
      const mockOTP = Math.floor(100000 + Math.random() * 900000).toString();
      console.log('Mock OTP:', mockOTP); // In demo, show OTP in console
      
      Alert.alert(
        'OTP Sent',
        `OTP has been sent to ${formData.mobileNumber}\n\nFor demo: ${mockOTP}`,
        [{text: 'OK'}]
      );
      
      setStep('otp');
    } catch (error) {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!validateOTP()) return;

    setLoading(true);
    try {
      // Mock OTP verification - in real implementation, this would verify with Firebase
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      Alert.alert(
        'Login Successful',
        'Welcome to SwasthaSaarthi!',
        [{
          text: 'Continue',
          onPress: () => navigation.replace('PatientDashboard')
        }]
      );
    } catch (error) {
      Alert.alert('Error', 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = () => {
    Alert.alert(
      'Resend OTP',
      'OTP has been resent to your mobile number',
      [{text: 'OK'}]
    );
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Icon 
              name="account-key" 
              size={60} 
              color={theme.colors.primary}
              style={styles.icon}
            />
            <Text variant="headlineSmall" style={[styles.title, {color: theme.colors.onSurface}]}>
              {step === 'credentials' ? 'Patient Login' : 'Verify OTP'}
            </Text>
            <Text variant="bodyMedium" style={[styles.subtitle, {color: theme.colors.onSurfaceVariant}]}>
              {step === 'credentials' 
                ? 'Enter your Aadhaar and mobile number to login'
                : `Enter the OTP sent to ${formData.mobileNumber}`
              }
            </Text>
          </View>

          {/* Form */}
          <Card style={[styles.formCard, {backgroundColor: theme.colors.surface}]}>
            <Card.Content style={styles.formContent}>
              {step === 'credentials' ? (
                <>
                  <TextInput
                    label="Aadhaar Number"
                    value={formData.aadhaarNumber}
                    onChangeText={(value) => handleInputChange('aadhaarNumber', value)}
                    mode="outlined"
                    keyboardType="numeric"
                    maxLength={14}
                    placeholder="1234 5678 9012"
                    left={<TextInput.Icon icon="card-account-details" />}
                    error={!!errors.aadhaarNumber}
                    style={styles.input}
                  />
                  <HelperText type="error" visible={!!errors.aadhaarNumber}>
                    {errors.aadhaarNumber}
                  </HelperText>

                  <TextInput
                    label="Mobile Number"
                    value={formData.mobileNumber}
                    onChangeText={(value) => handleInputChange('mobileNumber', value)}
                    mode="outlined"
                    keyboardType="phone-pad"
                    maxLength={10}
                    placeholder="9876543210"
                    left={<TextInput.Icon icon="phone" />}
                    error={!!errors.mobileNumber}
                    style={styles.input}
                  />
                  <HelperText type="error" visible={!!errors.mobileNumber}>
                    {errors.mobileNumber}
                  </HelperText>

                  <Button
                    mode="contained"
                    onPress={handleSendOTP}
                    loading={loading}
                    disabled={loading}
                    style={[styles.submitButton, {backgroundColor: theme.colors.primary}]}
                    contentStyle={styles.buttonContent}
                    labelStyle={styles.buttonLabel}
                    icon="send"
                  >
                    {loading ? 'Sending OTP...' : 'Send OTP'}
                  </Button>
                </>
              ) : (
                <>
                  <TextInput
                    label="Enter OTP"
                    value={formData.otp}
                    onChangeText={(value) => handleInputChange('otp', value)}
                    mode="outlined"
                    keyboardType="numeric"
                    maxLength={6}
                    placeholder="123456"
                    left={<TextInput.Icon icon="lock" />}
                    error={!!errors.otp}
                    style={styles.input}
                  />
                  <HelperText type="error" visible={!!errors.otp}>
                    {errors.otp}
                  </HelperText>

                  <Button
                    mode="contained"
                    onPress={handleVerifyOTP}
                    loading={loading}
                    disabled={loading}
                    style={[styles.submitButton, {backgroundColor: theme.colors.primary}]}
                    contentStyle={styles.buttonContent}
                    labelStyle={styles.buttonLabel}
                    icon="check"
                  >
                    {loading ? 'Verifying...' : 'Verify & Login'}
                  </Button>

                  <Button
                    mode="text"
                    onPress={handleResendOTP}
                    disabled={loading}
                    style={styles.resendButton}
                    labelStyle={[styles.resendLabel, {color: theme.colors.primary}]}
                  >
                    Resend OTP
                  </Button>

                  <Button
                    mode="text"
                    onPress={() => setStep('credentials')}
                    disabled={loading}
                    style={styles.backButton}
                    labelStyle={[styles.backLabel, {color: theme.colors.onSurfaceVariant}]}
                    icon="arrow-left"
                  >
                    Change Number
                  </Button>
                </>
              )}
            </Card.Content>
          </Card>

          {/* Footer */}
          <View style={styles.footer}>
            <Text variant="bodySmall" style={[styles.footerText, {color: theme.colors.onSurfaceVariant}]}>
              This is a demo application with mock Aadhaar integration.
              In production, this would use real Aadhaar authentication.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  header: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  icon: {
    marginBottom: spacing.md,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: spacing.md,
  },
  formCard: {
    elevation: 4,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: spacing.xl,
  },
  formContent: {
    paddingVertical: spacing.lg,
  },
  input: {
    marginBottom: spacing.xs,
  },
  submitButton: {
    marginTop: spacing.lg,
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: spacing.sm,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  resendButton: {
    marginTop: spacing.md,
  },
  resendLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  backButton: {
    marginTop: spacing.sm,
  },
  backLabel: {
    fontSize: 14,
  },
  footer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
  },
  footerText: {
    textAlign: 'center',
    lineHeight: 18,
    fontStyle: 'italic',
  },
});

export default LoginScreen;