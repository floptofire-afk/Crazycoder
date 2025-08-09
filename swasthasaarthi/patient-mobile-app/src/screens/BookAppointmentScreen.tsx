import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  useTheme,
  TextInput,
  RadioButton,
  Chip,
} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DatePicker from 'react-native-date-picker';

import {RootStackParamList} from '../navigation/AppNavigator';
import {spacing} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'BookAppointment'>;

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  available: boolean;
}

const BookAppointmentScreen: React.FC<Props> = ({navigation}) => {
  const theme = useTheme();
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [symptoms, setSymptoms] = useState<string>('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  // Mock doctors data
  const doctors: Doctor[] = [
    {id: '1', name: 'Dr. Priya Sharma', specialization: 'General Medicine', available: true},
    {id: '2', name: 'Dr. Rajesh Gupta', specialization: 'Cardiology', available: true},
    {id: '3', name: 'Dr. Anjali Patel', specialization: 'Pediatrics', available: false},
    {id: '4', name: 'Dr. Suresh Kumar', specialization: 'Orthopedics', available: true},
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  const handleBookAppointment = async () => {
    if (!selectedDoctor) {
      Alert.alert('Error', 'Please select a doctor');
      return;
    }
    if (!selectedTime) {
      Alert.alert('Error', 'Please select a time slot');
      return;
    }
    if (!symptoms.trim()) {
      Alert.alert('Error', 'Please describe your symptoms');
      return;
    }

    setLoading(true);
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const doctor = doctors.find(d => d.id === selectedDoctor);
      Alert.alert(
        'Appointment Booked',
        `Your appointment with ${doctor?.name} is scheduled for ${selectedDate.toDateString()} at ${selectedTime}`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack()
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* Doctor Selection */}
          <Card style={[styles.card, {backgroundColor: theme.colors.surface}]}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Icon name="doctor" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                  Select Doctor
                </Text>
              </View>
              
              <RadioButton.Group 
                onValueChange={setSelectedDoctor} 
                value={selectedDoctor}
              >
                {doctors.map((doctor) => (
                  <View key={doctor.id} style={styles.doctorItem}>
                    <RadioButton.Item
                      label={`${doctor.name} - ${doctor.specialization}`}
                      value={doctor.id}
                      disabled={!doctor.available}
                      labelStyle={[
                        styles.doctorLabel,
                        {color: doctor.available ? theme.colors.onSurface : theme.colors.onSurfaceVariant}
                      ]}
                    />
                    {!doctor.available && (
                      <Chip 
                        compact 
                        style={[styles.unavailableChip, {backgroundColor: theme.colors.error + '20'}]}
                        textStyle={{color: theme.colors.error, fontSize: 12}}
                      >
                        Unavailable
                      </Chip>
                    )}
                  </View>
                ))}
              </RadioButton.Group>
            </Card.Content>
          </Card>

          {/* Date Selection */}
          <Card style={[styles.card, {backgroundColor: theme.colors.surface}]}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Icon name="calendar" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                  Select Date
                </Text>
              </View>
              
              <Button
                mode="outlined"
                onPress={() => setShowDatePicker(true)}
                style={styles.dateButton}
                icon="calendar"
              >
                {selectedDate.toDateString()}
              </Button>

              <DatePicker
                modal
                open={showDatePicker}
                date={selectedDate}
                mode="date"
                minimumDate={new Date()}
                onConfirm={(date) => {
                  setShowDatePicker(false);
                  setSelectedDate(date);
                }}
                onCancel={() => {
                  setShowDatePicker(false);
                }}
              />
            </Card.Content>
          </Card>

          {/* Time Selection */}
          <Card style={[styles.card, {backgroundColor: theme.colors.surface}]}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Icon name="clock" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                  Select Time
                </Text>
              </View>
              
              <View style={styles.timeSlots}>
                {timeSlots.map((time) => (
                  <Chip
                    key={time}
                    selected={selectedTime === time}
                    onPress={() => setSelectedTime(time)}
                    style={[
                      styles.timeChip,
                      selectedTime === time && {backgroundColor: theme.colors.primary}
                    ]}
                    textStyle={[
                      styles.timeChipText,
                      selectedTime === time && {color: theme.colors.surface}
                    ]}
                  >
                    {time}
                  </Chip>
                ))}
              </View>
            </Card.Content>
          </Card>

          {/* Symptoms */}
          <Card style={[styles.card, {backgroundColor: theme.colors.surface}]}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Icon name="clipboard-text" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                  Describe Symptoms
                </Text>
              </View>
              
              <TextInput
                label="Symptoms & Concerns"
                value={symptoms}
                onChangeText={setSymptoms}
                mode="outlined"
                multiline
                numberOfLines={4}
                placeholder="Please describe your symptoms, concerns, or reason for visit..."
                style={styles.symptomsInput}
              />
            </Card.Content>
          </Card>

          {/* Book Button */}
          <Button
            mode="contained"
            onPress={handleBookAppointment}
            loading={loading}
            disabled={loading || !selectedDoctor || !selectedTime || !symptoms.trim()}
            style={[styles.bookButton, {backgroundColor: theme.colors.primary}]}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
            icon="calendar-check"
          >
            {loading ? 'Booking...' : 'Book Appointment'}
          </Button>

          <Text variant="bodySmall" style={[styles.disclaimer, {color: theme.colors.onSurfaceVariant}]}>
            You will receive a confirmation SMS once your appointment is confirmed by the healthcare center.
          </Text>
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
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  card: {
    marginBottom: spacing.md,
    elevation: 2,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
  doctorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  doctorLabel: {
    flex: 1,
  },
  unavailableChip: {
    marginLeft: spacing.sm,
  },
  dateButton: {
    marginTop: spacing.sm,
  },
  timeSlots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
  },
  timeChip: {
    margin: spacing.xs,
  },
  timeChipText: {
    fontSize: 14,
  },
  symptomsInput: {
    marginTop: spacing.sm,
  },
  bookButton: {
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: spacing.sm,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  disclaimer: {
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: spacing.md,
    fontStyle: 'italic',
  },
});

export default BookAppointmentScreen;