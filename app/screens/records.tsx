import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { reportAPI } from '../../utils/api';
import { useRouter } from 'expo-router';
import { TrendingUp, ArrowRight, Plus } from 'lucide-react-native';

const getCategoryDisplayName = (category: string): string => {
  const categoryMap: { [key: string]: string } = {
    'blood-test': 'Hematology',
    'gut-test': 'Gastroenterology',
    'urine-test': 'Urology',
    'liver-function': 'Hepatology',
    'kidney-function': 'Nephrology',
    'lipid-profile': 'Cardiology',
    'thyroid-test': 'Endocrinology',
    'diabetes-panel': 'Diabetes',
    'cardiac-markers': 'Cardiac',
    'inflammatory-markers': 'Inflammatory',
    'vitamin-levels': 'Vitamin',
    'mineral-levels': 'Mineral',
    'hormone-test': 'Hormone',
    'tumor-markers': 'Tumor',
    'allergy-test': 'Allergy',
    'immunology-test': 'Immunology',
    'coagulation-profile': 'Coagulation',
    'electrolyte-panel': 'Electrolyte',
  };
  return categoryMap[category] || category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' ');
};

// Define types
interface ReportStats {
  totalReports: number;
  byType: Record<string, number>;
  byMonth: Record<string, number>;
  recentReports: any[];
}

interface MedicalReport {
  _id: string;
  category: string;
  date: string;
  results?: any;
  notes?: string;
}

const MedicalRecordsScreen = () => {
  const router = useRouter();
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [stats, setStats] = useState<ReportStats | null>(null);
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(null);
  const [showReportDetailModal, setShowReportDetailModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch reports and stats when component mounts
  useEffect(() => {
    fetchReports();
    fetchStats();
  }, []);

  // Fetch user medical reports
  const fetchReports = async () => {
    setLoading(true);
    const { data, error } = await reportAPI.getReports();
    setLoading(false);
    
    if (data && data.reports) {
      setReports(data.reports);
    } else {
      Alert.alert('Error', `Error fetching reports: ${error}`);
    }
  };

  // Fetch report statistics
  const fetchStats = async () => {
    const { data, error } = await reportAPI.getReportStats();
    
    if (data && data.stats) {
      setStats(data.stats);
    } else {
      Alert.alert('Error', `Error fetching stats: ${error}`);
    }
  };

  // View report details
  const viewReportDetails = (report: MedicalReport) => {
    setSelectedReport(report);
    setShowReportDetailModal(true);
  };

  // Close report detail modal
  const closeReportDetailModal = () => {
    setShowReportDetailModal(false);
    setSelectedReport(null);
  };

  // Render report results based on category
  const renderReportResults = (report: MedicalReport) => {
    if (!report.results) return null;
    
    // For blood test results, show key values
    if (report.category === 'blood-test') {
      return (
        <View style={{ marginTop: 8 }}>
          <Text style={{ fontSize: 12, color: '#6b7280' }}>Key Results:</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
            {Object.entries(report.results).slice(0, 3).map(([key, value]) => (
              <Text key={key} style={styles.resultTag}>
                {key}: {value as string}
              </Text>
            ))}
            {Object.keys(report.results).length > 3 && (
              <Text style={styles.resultTag}>
                +{Object.keys(report.results).length - 3} more
              </Text>
            )}
          </View>
        </View>
      );
    }
    
    // For urine test results, show key values
    if (report.category === 'urine-test') {
      return (
        <View style={{ marginTop: 8 }}>
          <Text style={{ fontSize: 12, color: '#6b7280' }}>Key Results:</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
            {Object.entries(report.results).slice(0, 3).map(([key, value]) => (
              <Text key={key} style={styles.resultTag}>
                {key}: {value as string}
              </Text>
            ))}
            {Object.keys(report.results).length > 3 && (
              <Text style={styles.resultTag}>
                +{Object.keys(report.results).length - 3} more
              </Text>
            )}
          </View>
        </View>
      );
    }
    
    return null;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Medical Records</Text>
      </View>
      
      {/* Report Analysis Section */}
      <View style={styles.analysisSection}>
        <View style={styles.analysisHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TrendingUp size={20} color="#0d9488" />
            <Text style={styles.analysisTitle}>Health Trend Analysis</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/screens/reportAnalysis' as any)}>
            <Text style={styles.analysisViewAll}>View all</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={styles.analysisCard}
          onPress={() => router.push('/screens/reportAnalysis' as any)}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={styles.analysisIconContainer}>
              <TrendingUp size={24} color="#0d9488" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.analysisCardTitle}>Analyze Your Health Trends</Text>
              <Text style={styles.analysisCardSubtitle}>Compare your last 3 reports to see health trends</Text>
            </View>
            <ArrowRight size={20} color="#9ca3af" />
          </View>
        </TouchableOpacity>
      </View>
      
      {stats && (
        <View style={styles.statsContainer}>
          <Text style={styles.statsTitle}>Report Statistics</Text>
          <View style={styles.statsRow}>
            <Text>Total Reports:</Text>
            <Text style={styles.statsValue}>{stats.totalReports}</Text>
          </View>
          <Text style={styles.statsSubtitle}>By Type:</Text>
          {Object.entries(stats.byType).map(([type, count]) => (
            <View key={type} style={styles.statsRow}>
              <Text>{type}:</Text>
              <Text style={styles.statsValue}>{count}</Text>
            </View>
          ))}
        </View>
      )}
      
      {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Reports</Text>
        
        {loading ? (
          <Text>Loading reports...</Text>
        ) : stats && stats.recentReports.length > 0 ? (
          stats.recentReports.map((report: MedicalReport) => (
            <TouchableOpacity 
              key={report._id} 
              style={styles.reportCard}
              onPress={() => viewReportDetails(report)}
            >
              <View style={styles.reportHeader}>
                <Text style={styles.reportTitle} numberOfLines={1}>{getCategoryDisplayName(report.category)}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{report.category}</Text>
                </View>
              </View>
              <Text style={styles.reportDate}>
                {new Date(report.date).toLocaleDateString()}
              </Text>
              {renderReportResults(report)}
            </TouchableOpacity>
          ))
        ) : (
          <Text>No reports yet.</Text>
        )}
      </View> */}
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>All Reports</Text>
        
        {loading ? (
          <Text>Loading reports...</Text>
        ) : reports.length === 0 ? (
          <Text>You have no medical reports.</Text>
        ) : (
          reports.map((report: MedicalReport) => (
            <TouchableOpacity 
              key={report._id} 
              style={styles.reportCard}
              onPress={() => viewReportDetails(report)}
            >
              <View style={styles.reportHeader}>
                <Text style={styles.reportTitle} numberOfLines={1}>{getCategoryDisplayName(report.category)}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{report.category}</Text>
                </View>
              </View>
              <Text style={styles.reportDate}>
                {new Date(report.date).toLocaleDateString()}
              </Text>
              {renderReportResults(report)}
            </TouchableOpacity>
          ))
        )}
      </View>

      {/* Report Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showReportDetailModal}
        onRequestClose={closeReportDetailModal}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View style={{ backgroundColor: 'white', borderRadius: 15, padding: 20, width: '90%', maxHeight: '80%' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', textTransform: 'capitalize' }}>
                {selectedReport?.category ? getCategoryDisplayName(selectedReport.category) : ''}
              </Text>
              <TouchableOpacity onPress={closeReportDetailModal}>
                <Text style={{ fontSize: 18, color: '#666' }}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView>
              <View style={{ marginBottom: 10 }}>
                <Text style={{ fontWeight: '600', marginBottom: 5, color: '#4b5563' }}>Category</Text>
                <Text style={{ textTransform: 'capitalize' }}>{selectedReport?.category}</Text>
              </View>
              
              <View style={{ marginBottom: 10 }}>
                <Text style={{ fontWeight: '600', marginBottom: 5, color: '#4b5563' }}>Date</Text>
                <Text>{selectedReport?.date ? new Date(selectedReport.date).toLocaleDateString() : ''}</Text>
              </View>
              
              {selectedReport?.results && Object.keys(selectedReport.results).length > 0 && (
                <View style={{ marginBottom: 10 }}>
                  <Text style={{ fontWeight: '600', marginBottom: 5, color: '#4b5563' }}>Results</Text>
                  <View style={{ backgroundColor: '#f9fafb', padding: 12, borderRadius: 8 }}>
                    {Object.entries(selectedReport.results).map(([key, value]) => (
                      <View key={key} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                        <Text style={{ textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}</Text>
                        <Text style={{ fontWeight: '500' }}>{String(value)}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
              
              {selectedReport?.notes && (
                <View style={{ marginBottom: 10 }}>
                  <Text style={{ fontWeight: '600', marginBottom: 5, color: '#4b5563' }}>Notes</Text>
                  <Text>{selectedReport.notes}</Text>
                </View>
              )}
            </ScrollView>
            
            <TouchableOpacity
              style={{ backgroundColor: '#0d9488', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 15 }}
              onPress={closeReportDetailModal}
            >
              <Text style={{ color: 'white', fontWeight: '600' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  statsContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#111827',
  },
  statsSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5,
    color: '#374151',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  statsValue: {
    fontWeight: '600',
    color: '#0d9488',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#111827',
  },
  reportCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    color: '#111827',
    textTransform: 'capitalize',
  },
  categoryBadge: {
    backgroundColor: '#ecfdf5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#047857',
    textTransform: 'capitalize',
  },
  reportDate: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  resultTag: {
    fontSize: 11,
    backgroundColor: '#f3f4f6',
    color: '#374151',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 4,
    marginBottom: 4,
  },
  analysisSection: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  analysisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  analysisTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 8,
  },
  analysisViewAll: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0d9488',
  },
  analysisCard: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 12,
  },
  analysisIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ecfdf5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  analysisCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  analysisCardSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
  addReportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0d9488',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginVertical: 16,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addReportButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default MedicalRecordsScreen;