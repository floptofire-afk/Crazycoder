import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Text, Card, useTheme} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {spacing} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AppointmentDetails'>;

const AppointmentDetailsScreen: React.FC<Props> = ({route}) => {
  const theme = useTheme();
  const {appointmentId} = route.params;

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.content}>
        <Card style={[styles.card, {backgroundColor: theme.colors.surface}]}>
          <Card.Content>
            <Text variant="titleLarge" style={{color: theme.colors.onSurface, marginBottom: spacing.md}}>
              Appointment Details
            </Text>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
              Appointment ID: {appointmentId}
            </Text>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginTop: spacing.sm}}>
              This screen will show detailed appointment information including doctor details, scheduled time, symptoms, and status.
            </Text>
          </Card.Content>
        </Card>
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
    padding: spacing.md,
  },
  card: {
    elevation: 2,
  },
});

export default AppointmentDetailsScreen;