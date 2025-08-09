import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  useTheme,
  Avatar,
  Chip,
} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {RootStackParamList} from '../navigation/AppNavigator';
import {spacing} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'PatientDashboard'>;

const {width} = Dimensions.get('window');

const PatientDashboard: React.FC<Props> = ({navigation}) => {
  const theme = useTheme();

  // Mock patient data - in real app, this would come from API/storage
  const patientData = {
    name: 'Rajesh Kumar',
    aadhaar: '1234 5678 9012',
    mobile: '9876543210',
    age: 35,
    upcomingAppointments: 2,
    totalPrescriptions: 8,
  };

  const navigateToBookAppointment = () => {
    navigation.navigate('BookAppointment');
  };

  const navigateToPrescriptionHistory = () => {
    navigation.navigate('PrescriptionHistory');
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* Welcome Header */}
          <Card style={[styles.welcomeCard, {backgroundColor: theme.colors.primary}]}>
            <Card.Content style={styles.welcomeContent}>
              <View style={styles.welcomeHeader}>
                <Avatar.Icon 
                  size={60} 
                  icon="account" 
                  style={[styles.avatar, {backgroundColor: theme.colors.surface}]}
                  color={theme.colors.primary}
                />
                <View style={styles.welcomeText}>
                  <Text variant="headlineSmall" style={[styles.welcomeName, {color: theme.colors.surface}]}>
                    Welcome, {patientData.name}
                  </Text>
                  <Text variant="bodyMedium" style={[styles.welcomeSubtext, {color: theme.colors.surface}]}>
                    Aadhaar: {patientData.aadhaar}
                  </Text>
                </View>
              </View>
              
              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Text variant="titleLarge" style={[styles.statNumber, {color: theme.colors.surface}]}>
                    {patientData.upcomingAppointments}
                  </Text>
                  <Text variant="bodySmall" style={[styles.statLabel, {color: theme.colors.surface}]}>
                    Upcoming Appointments
                  </Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text variant="titleLarge" style={[styles.statNumber, {color: theme.colors.surface}]}>
                    {patientData.totalPrescriptions}
                  </Text>
                  <Text variant="bodySmall" style={[styles.statLabel, {color: theme.colors.surface}]}>
                    Total Prescriptions
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          {/* Quick Actions */}
          <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            Quick Actions
          </Text>

          <View style={styles.actionsContainer}>
            {/* Book Appointment Card */}
            <Card 
              style={[styles.actionCard, {backgroundColor: theme.colors.surface}]}
              onPress={navigateToBookAppointment}
            >
              <Card.Content style={styles.actionContent}>
                <View style={styles.actionHeader}>
                  <Icon 
                    name="calendar-plus" 
                    size={48} 
                    color={theme.colors.secondary}
                    style={styles.actionIcon}
                  />
                  <Text variant="titleMedium" style={[styles.actionTitle, {color: theme.colors.onSurface}]}>
                    Book Appointments
                  </Text>
                </View>
                <Text variant="bodyMedium" style={[styles.actionDescription, {color: theme.colors.onSurfaceVariant}]}>
                  Schedule your medical appointments with available doctors
                </Text>
                <Button 
                  mode="contained"
                  onPress={navigateToBookAppointment}
                  style={[styles.actionButton, {backgroundColor: theme.colors.secondary}]}
                  contentStyle={styles.buttonContent}
                  labelStyle={styles.buttonLabel}
                  icon="calendar-check"
                >
                  Book Now
                </Button>
              </Card.Content>
            </Card>

            {/* Prescription History Card */}
            <Card 
              style={[styles.actionCard, {backgroundColor: theme.colors.surface}]}
              onPress={navigateToPrescriptionHistory}
            >
              <Card.Content style={styles.actionContent}>
                <View style={styles.actionHeader}>
                  <Icon 
                    name="file-document-multiple" 
                    size={48} 
                    color={theme.colors.tertiary}
                    style={styles.actionIcon}
                  />
                  <Text variant="titleMedium" style={[styles.actionTitle, {color: theme.colors.onSurface}]}>
                    Prescription History
                  </Text>
                </View>
                <Text variant="bodyMedium" style={[styles.actionDescription, {color: theme.colors.onSurfaceVariant}]}>
                  View your past prescriptions and medicine details
                </Text>
                <Button 
                  mode="contained"
                  onPress={navigateToPrescriptionHistory}
                  style={[styles.actionButton, {backgroundColor: theme.colors.tertiary}]}
                  contentStyle={styles.buttonContent}
                  labelStyle={styles.buttonLabel}
                  icon="history"
                >
                  View History
                </Button>
              </Card.Content>
            </Card>
          </View>

          {/* Health Status */}
          <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            Health Status
          </Text>

          <Card style={[styles.healthCard, {backgroundColor: theme.colors.surface}]}>
            <Card.Content style={styles.healthContent}>
              <View style={styles.healthHeader}>
                <Icon 
                  name="heart-pulse" 
                  size={32} 
                  color={theme.colors.error}
                />
                <Text variant="titleMedium" style={[styles.healthTitle, {color: theme.colors.onSurface}]}>
                  Recent Health Summary
                </Text>
              </View>
              
              <View style={styles.healthTags}>
                <Chip 
                  icon="check-circle"
                  style={[styles.healthChip, {backgroundColor: theme.colors.tertiary + '20'}]}
                  textStyle={{color: theme.colors.tertiary}}
                >
                  Blood Pressure: Normal
                </Chip>
                <Chip 
                  icon="alert-circle"
                  style={[styles.healthChip, {backgroundColor: theme.colors.error + '20'}]}
                  textStyle={{color: theme.colors.error}}
                >
                  Diabetes: Monitor
                </Chip>
                <Chip 
                  icon="check-circle"
                  style={[styles.healthChip, {backgroundColor: theme.colors.secondary + '20'}]}
                  textStyle={{color: theme.colors.secondary}}
                >
                  Weight: Stable
                </Chip>
              </View>

              <Text variant="bodySmall" style={[styles.healthNote, {color: theme.colors.onSurfaceVariant}]}>
                Last updated: Today, 2:30 PM
              </Text>
            </Card.Content>
          </Card>

          {/* Emergency Contact */}
          <Card style={[styles.emergencyCard, {backgroundColor: theme.colors.error + '10', borderColor: theme.colors.error}]}>
            <Card.Content style={styles.emergencyContent}>
              <View style={styles.emergencyHeader}>
                <Icon 
                  name="phone-alert" 
                  size={24} 
                  color={theme.colors.error}
                />
                <Text variant="titleMedium" style={[styles.emergencyTitle, {color: theme.colors.error}]}>
                  Emergency Contact
                </Text>
              </View>
              <Text variant="bodyMedium" style={[styles.emergencyText, {color: theme.colors.onSurface}]}>
                For medical emergencies, call: 
              </Text>
              <Text variant="titleMedium" style={[styles.emergencyNumber, {color: theme.colors.error}]}>
                108 - Ambulance Service
              </Text>
            </Card.Content>
          </Card>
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
  welcomeCard: {
    marginBottom: spacing.lg,
    elevation: 4,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  welcomeContent: {
    paddingVertical: spacing.lg,
  },
  welcomeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatar: {
    marginRight: spacing.md,
  },
  welcomeText: {
    flex: 1,
  },
  welcomeName: {
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  welcomeSubtext: {
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  statLabel: {
    textAlign: 'center',
    opacity: 0.9,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: spacing.md,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginVertical: spacing.md,
  },
  actionsContainer: {
    marginBottom: spacing.lg,
  },
  actionCard: {
    marginBottom: spacing.md,
    elevation: 2,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionContent: {
    paddingVertical: spacing.lg,
  },
  actionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  actionIcon: {
    marginRight: spacing.md,
  },
  actionTitle: {
    fontWeight: '600',
    flex: 1,
  },
  actionDescription: {
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  actionButton: {
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: spacing.xs,
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  healthCard: {
    marginBottom: spacing.lg,
    elevation: 2,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  healthContent: {
    paddingVertical: spacing.lg,
  },
  healthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  healthTitle: {
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
  healthTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  healthChip: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  healthNote: {
    fontStyle: 'italic',
  },
  emergencyCard: {
    borderWidth: 1,
    elevation: 2,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  emergencyContent: {
    paddingVertical: spacing.md,
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  emergencyTitle: {
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
  emergencyText: {
    marginBottom: spacing.xs,
  },
  emergencyNumber: {
    fontWeight: 'bold',
  },
});

export default PatientDashboard;