import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  useTheme,
} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {RootStackParamList} from '../navigation/AppNavigator';
import {spacing} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const {width} = Dimensions.get('window');

const HomeScreen: React.FC<Props> = ({navigation}) => {
  const theme = useTheme();

  const navigateToLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.content}>
        {/* Header Section */}
        <View style={styles.header}>
          <Icon 
            name="hospital" 
            size={80} 
            color={theme.colors.primary}
            style={styles.logo}
          />
          <Text variant="headlineLarge" style={[styles.title, {color: theme.colors.primary}]}>
            SwasthaSaarthi
          </Text>
          <Text variant="titleMedium" style={[styles.subtitle, {color: theme.colors.onSurfaceVariant}]}>
            Aadhaar-Based Patient & Medicine Tracking System
          </Text>
        </View>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <Card style={[styles.featureCard, {backgroundColor: theme.colors.surface}]}>
            <Card.Content style={styles.featureContent}>
              <Icon name="shield-check" size={40} color={theme.colors.secondary} />
              <Text variant="titleMedium" style={styles.featureTitle}>
                Secure Authentication
              </Text>
              <Text variant="bodyMedium" style={[styles.featureText, {color: theme.colors.onSurfaceVariant}]}>
                Aadhaar-based secure login with OTP verification
              </Text>
            </Card.Content>
          </Card>

          <Card style={[styles.featureCard, {backgroundColor: theme.colors.surface}]}>
            <Card.Content style={styles.featureContent}>
              <Icon name="calendar-check" size={40} color={theme.colors.secondary} />
              <Text variant="titleMedium" style={styles.featureTitle}>
                Easy Appointments
              </Text>
              <Text variant="bodyMedium" style={[styles.featureText, {color: theme.colors.onSurfaceVariant}]}>
                Book and manage your medical appointments
              </Text>
            </Card.Content>
          </Card>

          <Card style={[styles.featureCard, {backgroundColor: theme.colors.surface}]}>
            <Card.Content style={styles.featureContent}>
              <Icon name="pill" size={40} color={theme.colors.secondary} />
              <Text variant="titleMedium" style={styles.featureTitle}>
                Medicine Tracking
              </Text>
              <Text variant="bodyMedium" style={[styles.featureText, {color: theme.colors.onSurfaceVariant}]}>
                Track your prescriptions and medicine history
              </Text>
            </Card.Content>
          </Card>
        </View>

        {/* Action Section */}
        <View style={styles.actionSection}>
          <Button
            mode="contained"
            onPress={navigateToLogin}
            style={[styles.loginButton, {backgroundColor: theme.colors.primary}]}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
            icon="account"
          >
            Login as Patient
          </Button>
          
          <Text variant="bodySmall" style={[styles.disclaimer, {color: theme.colors.onSurfaceVariant}]}>
            By continuing, you agree to our terms of service and privacy policy
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xl * 2,
    paddingBottom: spacing.xl,
  },
  logo: {
    marginBottom: spacing.md,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
    lineHeight: 24,
  },
  featuresSection: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  featureCard: {
    marginBottom: spacing.md,
    elevation: 2,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featureContent: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  featureTitle: {
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
    fontWeight: '600',
    textAlign: 'center',
  },
  featureText: {
    textAlign: 'center',
    lineHeight: 20,
  },
  actionSection: {
    paddingBottom: spacing.xl,
  },
  loginButton: {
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
  },
});

export default HomeScreen;