import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
} from 'react-native';
import {
  Text,
  Card,
  Chip,
  useTheme,
  Searchbar,
  FAB,
} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {RootStackParamList} from '../navigation/AppNavigator';
import {spacing} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'PrescriptionHistory'>;

interface Prescription {
  id: string;
  date: string;
  doctor: string;
  diagnosis: string;
  medicines: string[];
  status: 'active' | 'completed' | 'expired';
}

const PrescriptionHistoryScreen: React.FC<Props> = ({navigation}) => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock prescription data
  const prescriptions: Prescription[] = [
    {
      id: '1',
      date: '2024-01-15',
      doctor: 'Dr. Priya Sharma',
      diagnosis: 'Common Cold',
      medicines: ['Paracetamol 500mg', 'Cetrizine 10mg', 'Vitamin C'],
      status: 'completed'
    },
    {
      id: '2',
      date: '2024-01-10',
      doctor: 'Dr. Rajesh Gupta',
      diagnosis: 'Hypertension',
      medicines: ['Amlodipine 5mg', 'Metoprolol 25mg'],
      status: 'active'
    },
    {
      id: '3',
      date: '2024-01-05',
      doctor: 'Dr. Anjali Patel',
      diagnosis: 'Diabetes Management',
      medicines: ['Metformin 500mg', 'Glimepiride 1mg'],
      status: 'active'
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return theme.colors.secondary;
      case 'completed': return theme.colors.tertiary;
      case 'expired': return theme.colors.error;
      default: return theme.colors.onSurfaceVariant;
    }
  };

  const renderPrescription = ({item}: {item: Prescription}) => (
    <Card 
      style={[styles.prescriptionCard, {backgroundColor: theme.colors.surface}]}
      onPress={() => navigation.navigate('PrescriptionDetails', {prescriptionId: item.id})}
    >
      <Card.Content>
        <View style={styles.prescriptionHeader}>
          <View style={styles.prescriptionInfo}>
            <Text variant="titleMedium" style={[styles.prescriptionDate, {color: theme.colors.onSurface}]}>
              {new Date(item.date).toLocaleDateString('en-IN')}
            </Text>
            <Text variant="bodyMedium" style={[styles.doctorName, {color: theme.colors.onSurfaceVariant}]}>
              {item.doctor}
            </Text>
          </View>
          <Chip 
            compact
            style={[styles.statusChip, {backgroundColor: getStatusColor(item.status) + '20'}]}
            textStyle={{color: getStatusColor(item.status), fontSize: 12}}
          >
            {item.status.toUpperCase()}
          </Chip>
        </View>
        
        <Text variant="titleSmall" style={[styles.diagnosis, {color: theme.colors.onSurface}]}>
          {item.diagnosis}
        </Text>
        
        <View style={styles.medicinesContainer}>
          <Text variant="bodySmall" style={[styles.medicinesLabel, {color: theme.colors.onSurfaceVariant}]}>
            Medicines:
          </Text>
          <View style={styles.medicinesList}>
            {item.medicines.slice(0, 2).map((medicine, index) => (
              <Chip 
                key={index}
                compact
                style={styles.medicineChip}
                textStyle={{fontSize: 11}}
              >
                {medicine}
              </Chip>
            ))}
            {item.medicines.length > 2 && (
              <Text variant="bodySmall" style={[styles.moreText, {color: theme.colors.onSurfaceVariant}]}>
                +{item.medicines.length - 2} more
              </Text>
            )}
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  const filteredPrescriptions = prescriptions.filter(prescription =>
    prescription.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prescription.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prescription.medicines.some(medicine => 
      medicine.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.content}>
        <Searchbar
          placeholder="Search prescriptions..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={[styles.searchbar, {backgroundColor: theme.colors.surface}]}
          icon="magnify"
        />

        <FlatList
          data={filteredPrescriptions}
          renderItem={renderPrescription}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="file-document-outline" size={64} color={theme.colors.onSurfaceVariant} />
              <Text variant="titleMedium" style={[styles.emptyTitle, {color: theme.colors.onSurfaceVariant}]}>
                No prescriptions found
              </Text>
              <Text variant="bodyMedium" style={[styles.emptyText, {color: theme.colors.onSurfaceVariant}]}>
                {searchQuery ? 'Try adjusting your search terms' : 'Your prescription history will appear here'}
              </Text>
            </View>
          }
        />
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
    paddingHorizontal: spacing.md,
  },
  searchbar: {
    marginVertical: spacing.md,
    elevation: 2,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  prescriptionCard: {
    marginBottom: spacing.md,
    elevation: 2,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  prescriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  prescriptionInfo: {
    flex: 1,
  },
  prescriptionDate: {
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  doctorName: {
    fontSize: 14,
  },
  statusChip: {
    marginLeft: spacing.sm,
  },
  diagnosis: {
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  medicinesContainer: {
    marginTop: spacing.sm,
  },
  medicinesLabel: {
    marginBottom: spacing.xs,
    fontWeight: '500',
  },
  medicinesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  medicineChip: {
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  moreText: {
    marginLeft: spacing.xs,
    fontStyle: 'italic',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyTitle: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default PrescriptionHistoryScreen;