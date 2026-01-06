import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { reportAPI } from "../../utils/api";

// Define types
interface ReportTrendAnalysis {
  hasReports: boolean;
  analysis: {
    totalReports: number;
    reportTimeline: Array<{
      category: string;
      date: string | Date; // Backend returns string, frontend converts to Date
      id: string;
    }>;
    trends: Record<
      string,
      Record<
        string,
        {
          firstValue: number | string;
          lastValue: number | string;
          change?: number;
          percentChange?: number;
          changed?: boolean;
          trend: string;
        }
      >
    >;
    summary: {
      improvements: string[];
      deteriorations: string[];
      stable: string[];
    };
  };
  message: string;
}

const ReportAnalysisScreen = () => {
  const [analysis, setAnalysis] = useState<ReportTrendAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReportTrendAnalysis();
  }, []);

  const fetchReportTrendAnalysis = async () => {
    try {
      setLoading(true);
      const response = await reportAPI.getReportTrendAnalysis();
      
      if (response.error) {
        Alert.alert("Error", response.error as string);
        return;
      }
      
      setAnalysis(response.data?.data);
    } catch (error: any) {
      console.error("Error fetching report trend analysis:", error);
      Alert.alert("Error", error.message || "Failed to fetch report trend analysis");
    } finally {
      setLoading(false);
    }
  };

  // Function to prepare chart data for visualization
  const prepareChartData = (trends: Record<string, Record<string, any>>) => {
    const chartData: Array<{
      label: string;
      data: Array<{value: number, date: string}>;
      color: string;
    }> = [];
    
    // Convert trends data to chart format - Process all categories and fields
    Object.entries(trends).forEach(([category, categoryTrends]) => {
      Object.entries(categoryTrends).forEach(([field, trend]) => {
        // Check if we have allValues array from backend
        if (trend.allValues && Array.isArray(trend.allValues) && trend.allValues.length > 0) {
          // Use the actual report values
          const dataPoints = trend.allValues.map((valueObj: {value: number, date: string}, index: number) => ({
            value: valueObj.value,
            date: new Date(valueObj.date).toLocaleDateString() // Format the actual report date
          }));
          
          chartData.push({
            label: `${field} (${category})`,
            color: trend.percentChange < 0 ? '#10b981' : '#ef4444', // Green for improvement, red for deterioration
            data: dataPoints
          });
        } else if (trend.firstValue !== undefined && trend.lastValue !== undefined && 
            typeof trend.firstValue === 'number' && typeof trend.lastValue === 'number') {
          
          // Fallback to first and last values if allValues is not available
          const firstValue = parseFloat(trend.firstValue);
          const lastValue = parseFloat(trend.lastValue);
          
          // Create data points showing the comparison across reports
          chartData.push({
            label: `${field} (${category})`,
            color: trend.percentChange < 0 ? '#10b981' : '#ef4444', // Green for improvement, red for deterioration
            data: [
              { value: firstValue, date: 'First Report' },
              { value: firstValue + (lastValue - firstValue) / 2, date: 'Middle' },
              { value: lastValue, date: 'Latest Report' },
            ]
          });
        }
      });
    });
    
    return chartData;
  };

  // Render chart if available
  const renderChart = () => {
    if (!analysis || !analysis.analysis || !analysis.analysis.trends) {
      return null;
    }
    
    const chartData = prepareChartData(analysis.analysis.trends as Record<string, Record<string, any>>);
    
    // If no data, show a message
    if (chartData.length === 0) {
      return (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Report Trend Analysis</Text>
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No numeric test data available</Text>
            <Text style={styles.noDataSubtext}>Add reports with numeric test values to see trends.</Text>
          </View>
        </View>
      );
    }
    
    // Calculate global min and max values across all data series for consistent scaling
    const allValues: number[] = [];
    chartData.forEach(item => {
      item.data.forEach(point => {
        allValues.push(point.value);
      });
    });
    
    const globalMinValue = Math.min(...allValues);
    const globalMaxValue = Math.max(...allValues);
    const globalValueRange = globalMaxValue - globalMinValue || 1; // Avoid division by zero
    
    // Render vertical bar chart visualization with multiple data points
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Report Trend Analysis</Text>
        <View style={styles.chartContainer}>
          {chartData.map((item, index) => {
            return (
              <View key={index} style={styles.barChartItem}>
                <Text style={styles.barChartLabel}>{item.label}</Text>
                <View style={styles.barContainer}>
                  {item.data.map((point, pointIndex) => {
                    // Calculate bar height based on value relative to the global range
                    // Scale the value to a 0-80 range based on the global min-max range
                    const scaledValue = ((point.value - globalMinValue) / globalValueRange) * 80;
                    
                    // For proper visualization, we need to position the bar with respect to a baseline
                    // If the baseline is at the bottom of the container, all bars grow upward
                    return (
                      <View key={pointIndex} style={styles.valueGroup}>
                        <Text style={styles.barValue}>{point.value.toFixed(1)}</Text>
                        <View
                          style={[
                            styles.bar,
                            {
                              height: Math.max(scaledValue, 2), // Ensure minimum height for visibility
                              backgroundColor: item.color,
                              width: 30,
                              marginHorizontal: 2,
                            }
                          ]}
                        />
                        <Text style={styles.barValue}>{point.date}</Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0d9488" />
        <Text style={styles.loadingText}>Analyzing your reports...</Text>
      </View>
    );
  }

  if (!analysis) {
    return (
      <View style={styles.noDataContainer}>
        <Text style={styles.noDataText}>No analysis data available</Text>
      </View>
    );
  }

  if (!analysis.hasReports || analysis.analysis.totalReports < 2) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Report Analysis</Text>
        </View>

        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>{analysis.message}</Text>
          <Text style={styles.noDataSubtext}>
            Add at least 2 reports with different dates to view trends.
          </Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Report Analysis</Text>
      </View>

      {/* Chart Visualization */}
      {renderChart()}

      <View style={styles.messageContainer}>
        <Text style={styles.messageText}>{analysis.message}</Text>
      </View>

      {/* Health Trends Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Health Trends Summary</Text>

        {analysis.analysis.summary.improvements.length > 0 && (
          <View style={styles.trendSection}>
            <Text style={styles.trendTitle}>Improvements 📈</Text>
            {analysis.analysis.summary.improvements.map(
              (improvement, index) => (
                <View key={index} style={styles.trendItem}>
                  <Text style={styles.trendText}>✓ {improvement}</Text>
                </View>
              )
            )}
          </View>
        )}

        {analysis.analysis.summary.deteriorations.length > 0 && (
          <View style={styles.trendSection}>
            <Text style={styles.trendTitle}>Areas of Concern 📉</Text>
            {analysis.analysis.summary.deteriorations.map(
              (deterioration, index) => (
                <View key={index} style={styles.trendItem}>
                  <Text style={styles.trendText}>⚠️ {deterioration}</Text>
                </View>
              )
            )}
          </View>
        )}

        {analysis.analysis.summary.stable.length > 0 && (
          <View style={styles.trendSection}>
            <Text style={styles.trendTitle}>Stable Parameters</Text>
            {analysis.analysis.summary.stable.map((stable, index) => (
              <View key={index} style={styles.trendItem}>
                <Text style={styles.trendText}>• {stable}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* All Reports Timeline */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>All Reports Timeline</Text>

        {analysis.analysis.reportTimeline.map((report, index) => (
          <View key={report.id} style={styles.timelineItem}>
            <View style={styles.timelineDot} />
            <View style={styles.timelineContent}>
              <Text style={styles.timelineCategory}>
                {report.category.replace(/([A-Z])/g, " $1").trim()}
              </Text>
              <Text style={styles.timelineDate}>
                {new Date(
                  report.date instanceof Date
                    ? report.date
                    : new Date(report.date)
                ).toLocaleDateString()}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9fafb",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#6b7280",
  },
  header: {
    padding: 20,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  messageContainer: {
    backgroundColor: "#dbeafe",
    padding: 16,
    margin: 16,
    borderRadius: 8,
  },
  messageText: {
    fontSize: 14,
    color: "#1e40af",
    lineHeight: 20,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  noDataText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 8,
  },
  noDataSubtext: {
    fontSize: 14,
    color: "#9ca3af",
    textAlign: "center",
    lineHeight: 20,
  },
  section: {
    backgroundColor: "white",
    margin: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
  },
  trendSection: {
    marginBottom: 16,
  },
  trendTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  trendItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    marginBottom: 8,
  },
  trendText: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
  },
  categorySection: {
    marginBottom: 16,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  trendDetailItem: {
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  trendHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  fieldName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  trendBadge: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  valueRow: {
    flexDirection: "row",
    marginBottom: 4,
  },
  valueLabel: {
    fontSize: 12,
    color: "#6b7280",
    width: 60,
  },
  valueText: {
    fontSize: 12,
    color: "#111827",
    fontWeight: "500",
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
    paddingLeft: 8,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#0d9488",
    marginTop: 6,
    marginRight: 12,
  },
  timelineContent: {
    flex: 1,
  },
  timelineCategory: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  timelineDate: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },
  chartContainer: {
    marginTop: 16,
  },
  chartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    padding: 8,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
  },
  chartLabel: {
    flex: 1,
    fontSize: 12,
    color: '#374151',
    marginRight: 8,
  },
  chartBarContainer: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chartBar: {
    flex: 1,
    height: 20,
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    marginRight: 8,
    overflow: 'hidden',
  },
  chartValueBar: {
    height: '100%',
    borderRadius: 10,
  },
  chartValue: {
    fontSize: 11,
    fontWeight: '600',
    minWidth: 40,
    textAlign: 'right',
  },
  lineChartItem: {
    marginBottom: 16,
  },
  lineChartWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lineChartContainer: {
    flex: 1,
    height: 80,
    position: 'relative',
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 8,
    marginLeft: 8,
  },
  lineChart: {
    flex: 1,
    position: 'relative',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  lineSegment: {
    height: 2,
  },
  dataPoint: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dataPointLabel: {
    fontSize: 8,
    color: 'white',
    fontWeight: 'bold',
  },
  trendLabel: {
    flex: 1,
    fontSize: 12,
    color: '#374151',
  },
  trendValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
    marginHorizontal: 8,
  },
  trendIndicatorContainer: {
    marginHorizontal: 4,
  },
  trendIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendArrow: {
    fontSize: 12,
    color: 'white',
    fontWeight: 'bold',
  },
  barChartItem: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: 20,
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
  },
  barChartLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 10,
    width: '100%',
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 120,
    width: '100%',
    paddingHorizontal: 8,
    paddingVertical: 10,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
  },
  valueGroup: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 2,
  },
  barValue: {
    fontSize: 10,
    color: '#4b5563',
    textAlign: 'center',
  },
  bar: {
    borderRadius: 4,
    minWidth: 20,
    alignSelf: 'center',
  },
  graphViewItem: {
    marginBottom: 16,
    flexDirection: 'column',
  },
  graphViewLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  graphContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  yAxisContainer: {
    justifyContent: 'space-between',
    marginRight: 4,
    height: 100,
  },
  yAxisLabel: {
    fontSize: 10,
    color: '#6b7280',
  },
  graphArea: {
    flex: 1,
    height: 100,
    position: 'relative',
    backgroundColor: '#f9fafb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#e5e7eb',
  },
  dataLineContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  graphLine: {
    position: 'absolute',
    height: 2,
    backgroundColor: '#3b82f6',
  },
  graphPoint: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  graphPointLabel: {
    fontSize: 8,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default ReportAnalysisScreen;