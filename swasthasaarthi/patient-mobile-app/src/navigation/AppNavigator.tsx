import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import PatientDashboard from '../screens/PatientDashboard';
import BookAppointmentScreen from '../screens/BookAppointmentScreen';
import PrescriptionHistoryScreen from '../screens/PrescriptionHistoryScreen';
import AppointmentDetailsScreen from '../screens/AppointmentDetailsScreen';
import PrescriptionDetailsScreen from '../screens/PrescriptionDetailsScreen';

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  PatientDashboard: undefined;
  BookAppointment: undefined;
  PrescriptionHistory: undefined;
  AppointmentDetails: {appointmentId: string};
  PrescriptionDetails: {prescriptionId: string};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#4A90E2',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'SwasthaSaarthi',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          title: 'Patient Login',
        }}
      />
      <Stack.Screen
        name="PatientDashboard"
        component={PatientDashboard}
        options={{
          title: 'Dashboard',
          headerBackVisible: false,
        }}
      />
      <Stack.Screen
        name="BookAppointment"
        component={BookAppointmentScreen}
        options={{
          title: 'Book Appointment',
        }}
      />
      <Stack.Screen
        name="PrescriptionHistory"
        component={PrescriptionHistoryScreen}
        options={{
          title: 'Prescription History',
        }}
      />
      <Stack.Screen
        name="AppointmentDetails"
        component={AppointmentDetailsScreen}
        options={{
          title: 'Appointment Details',
        }}
      />
      <Stack.Screen
        name="PrescriptionDetails"
        component={PrescriptionDetailsScreen}
        options={{
          title: 'Prescription Details',
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;