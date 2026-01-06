// app/screens/chat.tsx
// Chat screen for medical symptom checking

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Send } from 'lucide-react-native';
import { chatAPI } from '../../utils/chatApi';

// Types
interface Message {
  _id?: string;
  sender: 'user' | 'ai';
  content: string;
  image?: string;
  timestamp?: string;
}

interface Conversation {
  _id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

// API Response Types
interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number | null;
}

const ChatScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const conversationId = params.conversationId as string;
  
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  
  const scrollViewRef = useRef<ScrollView>(null);

  // Fetch conversation data
  useEffect(() => {
    if (conversationId) {
      fetchConversation();
    } else {
      // Create a new conversation
      createNewConversation();
    }
  }, [conversationId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  };

  const createNewConversation = async () => {
    setLoading(true);
    try {
      const response: ApiResponse<any> = await chatAPI.createConversation('Aarogyam Chat');
      const { data, error } = response;
      if (data) {
        // Extract the actual conversation object from the nested data structure
        const conversationData = (data as any).data || data;
        setConversation(conversationData);
        setMessages([]);
      } else {
        Alert.alert('Error', error || 'Failed to create conversation');
      }
    } catch (err) {
      console.error('Error creating conversation:', err);
      Alert.alert('Error', 'Failed to create conversation');
    } finally {
      setLoading(false);
    }
  };

  const fetchConversation = async () => {
    setLoading(true);
    try {
      const response: ApiResponse<any> = await chatAPI.getConversationById(conversationId);
      const { data, error } = response;
      if (data) {
        // Extract the actual conversation object from the nested data structure
        const conversationData = (data as any).data || data;
        setConversation(conversationData);
        setMessages(conversationData.messages || []);
      } else {
        Alert.alert('Error', error || 'Failed to load conversation');
      }
    } catch (err) {
      console.error('Error fetching conversation:', err);
      Alert.alert('Error', 'Failed to load conversation');
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!inputText.trim() || !conversation) return;
    
    // Add user message to UI immediately
    const userMessage: Message = {
      sender: 'user',
      content: inputText.trim()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setSending(true);
    
    try {
      // Send message to backend
      const response: ApiResponse<any> = await chatAPI.sendMessage(conversation._id, inputText.trim());
      const { data, error } = response;
      if (data) {
        // Extract the actual conversation object from the nested data structure
        const conversationData = (data as any).data || data;
        // Update conversation with the full data including AI response
        setConversation(conversationData);
        setMessages(conversationData.messages);
      } else {
        // If there was an error, remove the user message and show error
        setMessages(prev => prev.filter(msg => msg !== userMessage));
        Alert.alert('Error', error || 'Failed to send message');
      }
    } catch (err) {
      console.error('Error sending message:', err);
      // If there was an error, remove the user message and show error
      setMessages(prev => prev.filter(msg => msg !== userMessage));
      Alert.alert('Error', 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const renderMessage = (message: Message, index: number) => {
    const isUser = message.sender === 'user';
    
    return (
      <View 
        key={index} 
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.aiMessageContainer
        ]}
      >
        <View 
          style={[
            styles.messageBubble,
            isUser ? styles.userMessageBubble : styles.aiMessageBubble
          ]}
        >
          <Text style={[styles.messageText, isUser ? styles.userMessageText : styles.aiMessageText]}>
            {message.content}
          </Text>
          
          {/* Display image if available (only for AI messages) */}
          {message.image && !isUser && (
            <View style={styles.imageContainer}>
              <Image 
                source={{ uri: message.image }} 
                style={styles.messageImage}
                resizeMode="contain"
              />
            </View>
          )}
          
          {message.timestamp && (
            <Text style={styles.timestamp}>
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          )}
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0d493d" />
          <Text style={styles.loadingText}>Loading conversation...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#0d493d" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {conversation?.title || 'Medical Assistant'}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Messages */}
      <KeyboardAvoidingView 
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <ScrollView 
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContentContainer}
        >
          {messages.length === 0 ? (
            <View style={styles.emptyStateContainer}>
              <Text style={styles.emptyStateText}>
                Hello! I'm your medical assistant. Please describe your symptoms or health concerns, and I'll provide guidance.
              </Text>
            </View>
          ) : (
            messages.map((message, index) => renderMessage(message, index))
          )}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Describe your symptoms..."
            multiline
            maxLength={1000}
            editable={!sending}
          />
          <TouchableOpacity 
            style={[styles.sendButton, (!inputText.trim() || sending) && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!inputText.trim() || sending}
          >
            {sending ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Send size={20} color="white" />
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSpacer: {
    width: 40, // Width of back button to center title
  },
  chatContainer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContentContainer: {
    padding: 16,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  messageContainer: {
    marginBottom: 16,
    maxWidth: '85%',
  },
  userMessageContainer: {
    alignSelf: 'flex-end',
  },
  aiMessageContainer: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    borderRadius: 18,
    padding: 12,
    paddingBottom: 16,
  },
  userMessageBubble: {
    backgroundColor: '#0d493d',
    borderBottomRightRadius: 4,
  },
  aiMessageBubble: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessageText: {
    color: 'white',
  },
  aiMessageText: {
    color: '#333',
  },
  imageContainer: {
    marginTop: 8,
    alignItems: 'center',
  },
  messageImage: {
    width: 200,
    height: 200,
    borderRadius: 8,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
    textAlign: 'right',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    marginRight: 8,
    fontSize: 16,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0d493d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#cccccc',
  },
});

export default ChatScreen;