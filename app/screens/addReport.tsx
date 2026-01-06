import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Picker,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';
import { ChevronLeft, Plus, Calendar, FileText, X } from 'lucide-react-native';
import { reportAPI } from '../../utils/api';

// Define types
interface ReportResult {
  [key: string]: string | number;
}

const AddReportScreen = () => {
  const [category, setCategory] = useState('blood-test');
  const [date, setDate] = useState('');
  const [results, setResults] = useState<ReportResult>({});
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [newResultKey, setNewResultKey] = useState('');
  const [newResultValue, setNewResultValue] = useState('');

  // Test categories
  const testCategories = [
    { value: 'blood-test', label: 'Hematology' },
    { value: 'gut-test', label: 'Gastroenterology' },
    { value: 'urine-test', label: 'Urology' },
    { value: 'liver-function', label: 'Hepatology' },
    { value: 'kidney-function', label: 'Nephrology' },
    { value: 'lipid-profile', label: 'Cardiology' },
    { value: 'thyroid-test', label: 'Endocrinology' },
    { value: 'diabetes-panel', label: 'Diabetes' },
    { value: 'cardiac-markers', label: 'Cardiac' },
    { value: 'inflammatory-markers', label: 'Inflammatory' },
    { value: 'vitamin-levels', label: 'Vitamin' },
    { value: 'mineral-levels', label: 'Mineral' },
    { value: 'hormone-test', label: 'Hormone' },
    { value: 'tumor-markers', label: 'Tumor' },
    { value: 'allergy-test', label: 'Allergy' },
    { value: 'immunology-test', label: 'Immunology' },
    { value: 'coagulation-profile', label: 'Coagulation' },
    { value: 'electrolyte-panel', label: 'Electrolyte' },
  ];

  // Add a new result key-value pair
  const addResult = () => {
    if (!newResultKey.trim()) {
      Alert.alert('Error', 'Please enter a test parameter name');
      return;
    }
    if (!newResultValue.trim()) {
      Alert.alert('Error', 'Please enter a test result value');
      return;
    }

    const normalizedKey = newResultKey.trim().replace(/\s+/g, '-').toLowerCase();
    setResults({
      ...results,
      [normalizedKey]: newResultValue.trim(),
    });

    setNewResultKey('');
    setNewResultValue('');
    setShowResultModal(false);
  };

  // Remove a result
  const removeResult = (key: string) => {
    const newResults = { ...results };
    delete newResults[key];
    setResults(newResults);
  };

  // Submit the report
  const submitReport = async () => {
    if (!date) {
      Alert.alert('Error', 'Please select a date for the report');
      return;
    }

    if (Object.keys(results).length === 0) {
      Alert.alert('Error', 'Please add at least one test result');
      return;
    }

    setLoading(true);

    try {
      const reportData = {
        category,
        date,
        results,
        notes,
      };

      const { data, error } = await reportAPI.createReport(reportData);

      if (data && data.report) {
        Alert.alert('Success', 'Medical report added successfully!', [
          { text: 'OK', onPress: () => router.back() }
        ]);
      } else {
        Alert.alert('Error', error || 'Failed to add medical report');
      }
    } catch (err) {
      console.error('Error creating report:', err);
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ChevronLeft size={24} color="#0d9488" />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Add Medical Report</Text>
            <Text style={styles.subtitle}>Enter your test results</Text>
          </View>
        </View>

        <View style={styles.formContainer}>
          {/* Category Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Test Category</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={category}
                onValueChange={(value) => setCategory(value)}
                style={styles.picker}
              >
                {testCategories.map((cat) => (
                  <Picker.Item key={cat.value} label={cat.label} value={cat.value} />
                ))}
              </Picker>
            </View>
          </View>

          {/* Date Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Test Date</Text>
            <TouchableOpacity
              onPress={() => {
                // In a real app, you'd use a date picker modal
                // For now, we'll use a simple text input
                const today = new Date().toISOString().split('T')[0];
                if (!date) {
                  setDate(today);
                } else {
                  Alert.alert('Date Picker', 'Date picker functionality would go here');
                }
              }}
              style={styles.dateInput}
            >
              <Calendar size={20} color="#6b7280" />
              <Text style={[styles.dateText, !date && styles.placeholderText]}>
                {date || 'Select date'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Results Section */}
          <View style={styles.inputGroup}>
            <View style={styles.sectionHeader}>
              <Text style={styles.label}>Test Results</Text>
              <TouchableOpacity
                onPress={() => {
                  setNewResultKey('');
                  setNewResultValue('');
                  setShowResultModal(true);
                }}
                style={styles.addButton}
              >
                <Plus size={16} color="white" />
                <Text style={styles.addButtonText}>Add Result</Text>
              </TouchableOpacity>
            </View>

            {Object.keys(results).length > 0 ? (
              <View style={styles.resultsList}>
                {Object.entries(results).map(([key, value]) => (
                  <View key={key} style={styles.resultItem}>
                    <View style={styles.resultTextContainer}>
                      <Text style={styles.resultKey}>
                        {key.replace(/([A-Z])/g, ' $1').replace(/-/g, ' ')}
                      </Text>
                      <Text style={styles.resultValue}>{value}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => removeResult(key)}
                      style={styles.removeButton}
                    >
                      <X size={16} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={styles.placeholderText}>No test results added yet</Text>
            )}
          </View>

          {/* Notes */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Notes (Optional)</Text>
            <TextInput
              style={styles.textArea}
              value={notes}
              onChangeText={setNotes}
              placeholder="Add any additional notes about the test..."
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={submitReport}
            disabled={loading}
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          >
            <Text style={styles.submitButtonText}>
              {loading ? 'Saving...' : 'Save Report'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Add Result Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showResultModal}
        onRequestClose={() => setShowResultModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Test Result</Text>
              <TouchableOpacity onPress={() => setShowResultModal(false)}>
                <X size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalInputContainer}>
              <Text style={styles.modalInputLabel}>Parameter Name</Text>
              <TextInput
                style={styles.modalInput}
                value={newResultKey}
                onChangeText={setNewResultKey}
                placeholder="e.g. Cholesterol, Glucose, etc."
              />
            </View>

            <View style={styles.modalInputContainer}>
              <Text style={styles.modalInputLabel}>Value</Text>
              <TextInput
                style={styles.modalInput}
                value={newResultValue}
                onChangeText={setNewResultValue}
                placeholder="e.g. 120 mg/dL, Normal, etc."
              />
            </View>

            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                onPress={() => setShowResultModal(false)}
                style={styles.modalCancelButton}
              >
                <Text style={styles.modalCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={addResult}
                style={styles.modalAddButton}
              >
                <Text style={styles.modalAddButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  backButton: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    marginRight: 12,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  picker: {
    height: 50,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  dateText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#111827',
  },
  placeholderText: {
    color: '#9ca3af',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0d9488',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  addButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  resultsList: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  resultItemLast: {
    borderBottomWidth: 0,
  },
  resultTextContainer: {
    flex: 1,
  },
  resultKey: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  resultValue: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  removeButton: {
    padding: 4,
  },
  textArea: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    height: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#0d9488',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  modalInputContainer: {
    marginBottom: 16,
  },
  modalInputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#111827',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
  },
  modalCancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 10,
  },
  modalCancelButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '600',
  },
  modalAddButton: {
    backgroundColor: '#0d9488',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  modalAddButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddReportScreen;