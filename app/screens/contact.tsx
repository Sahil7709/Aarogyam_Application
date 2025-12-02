import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { contactAPI } from '../../utils/api';

const ContactScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  // Handle form input changes
  const handleChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }
    
    if (formData.message.length < 10) {
      Alert.alert('Error', 'Message must be at least 10 characters long');
      return;
    }
    
    setLoading(true);
    const { data, error } = await contactAPI.submitMessage(formData);
    setLoading(false);
    
    if (data) {
      Alert.alert('Success', 'Message sent successfully! We will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      console.log('Contact message response:', data);
    } else {
      Alert.alert('Error', `Error sending message: ${error}`);
      console.log('Contact message error:', error.message || error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>
      
      <View style={styles.form}>
        <Text style={styles.label}>Name *</Text>
        <TextInput
          placeholder="Your name"
          value={formData.name}
          onChangeText={(value) => handleChange('name', value)}
          style={styles.input}
        />
        
        <Text style={styles.label}>Email *</Text>
        <TextInput
          placeholder="Your email"
          value={formData.email}
          onChangeText={(value) => handleChange('email', value)}
          style={styles.input}
          keyboardType="email-address"
        />
        
        <Text style={styles.label}>Subject *</Text>
        <TextInput
          placeholder="Subject"
          value={formData.subject}
          onChangeText={(value) => handleChange('subject', value)}
          style={styles.input}
        />
        
        <Text style={styles.label}>Message *</Text>
        <TextInput
          placeholder="Your message"
          value={formData.message}
          onChangeText={(value) => handleChange('message', value)}
          style={[styles.input, styles.textArea]}
          multiline
          numberOfLines={6}
        />
        
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={loading}
          style={[styles.button, loading && styles.buttonDisabled]}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Sending...' : 'Send Message'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Contact Information</Text>
        
        <View style={styles.infoItem}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📞</Text>
          </View>
          <View>
            <Text style={styles.infoLabel}>Phone</Text>
            <Text style={styles.infoValue}>+91 - 98701 20120</Text>
          </View>
        </View>
        
        <View style={styles.infoItem}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>✉️</Text>
          </View>
          <View>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>care@aarogyam.io</Text>
          </View>
        </View>
        
        <View style={styles.infoItem}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📍</Text>
          </View>
          <View>
            <Text style={styles.infoLabel}>Address</Text>
            <Text style={styles.infoValue}>D-80, Block-D, Sector-51, Noida, UP-201301</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#0d493d',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  infoContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e0f0ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    fontSize: 24,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: '#666',
  },
});

export default ContactScreen;