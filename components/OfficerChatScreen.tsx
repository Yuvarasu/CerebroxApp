// /components/OfficerChatScreen.js

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { styles } from '../styles/appStyles';
import { mockChatMessages } from '../data/mockData';

const OfficerChatScreen = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(mockChatMessages);

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: `m${messages.length + 1}`,
        sender: 'You',
        message: message.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSelf: true,
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  return (
    <View style={styles.chatScreenContainer}>
      <Text style={styles.screenTitle}>PathPilot</Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.chatBubble, item.isSelf ? styles.selfBubble : styles.otherBubble]}>
            {!item.isSelf && <Text style={styles.chatSender}>{item.sender}</Text>}
            <Text style={styles.chatMessage}>{item.message}</Text>
            <Text style={styles.chatTime}>{item.time}</Text>
          </View>
        )}
        contentContainerStyle={styles.chatMessagesContainer}
        inverted
      />
      <View style={styles.chatInputContainer}>
        <TextInput
          style={styles.chatInput}
          placeholder="Type a message..."
          placeholderTextColor="#888"
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OfficerChatScreen;