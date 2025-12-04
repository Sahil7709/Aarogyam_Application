// Simple test script to verify chat API functionality
const API_BASE_URL = 'http://localhost:5000/api';

async function testChatAPI() {
  try {
    console.log('Testing Chat API...');
    
    // Test creating a conversation
    console.log('\n1. Creating a conversation...');
    const createResponse = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: 'Test Conversation'
      })
    });
    
    const createData = await createResponse.json();
    console.log('Create conversation response:', createData);
    
    if (!createData.success) {
      console.log('Failed to create conversation');
      return;
    }
    
    const conversationId = createData.data._id;
    console.log('Created conversation with ID:', conversationId);
    
    // Test sending a message
    console.log('\n2. Sending a message...');
    const messageResponse = await fetch(`${API_BASE_URL}/chat/${conversationId}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sender: 'user',
        content: 'I have a headache and feel dizzy'
      })
    });
    
    const messageData = await messageResponse.json();
    console.log('Send message response:', messageData);
    
    if (!messageData.success) {
      console.log('Failed to send message');
      return;
    }
    
    // Test getting the conversation
    console.log('\n3. Getting conversation...');
    const getResponse = await fetch(`${API_BASE_URL}/chat/${conversationId}`);
    const getData = await getResponse.json();
    console.log('Get conversation response:', getData);
    
    if (!getData.success) {
      console.log('Failed to get conversation');
      return;
    }
    
    console.log('\nConversation messages:');
    getData.data.messages.forEach((msg, index) => {
      console.log(`${index + 1}. ${msg.sender}: ${msg.content}`);
    });
    
    console.log('\n✅ All tests passed!');
    
  } catch (error) {
    console.error('❌ Test failed with error:', error);
  }
}

testChatAPI();