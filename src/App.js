import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import LoginComponent from './components/LoginComponent';
import ChatComponent from './components/ChatComponent';

function App() {
  const [socket, setSocket] = useState(null);
  const [username, setUsername] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Initialize socket connection with proper configuration
    const socketURL = process.env.NODE_ENV === 'production' 
      ? undefined  // In production, uses the same origin
      : 'http://localhost:4000';
    
    const newSocket = io(socketURL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ['websocket', 'polling'],
    });

    newSocket.on('connect', () => {
      console.log('✓ Connected to server with socket ID:', newSocket.id);
    });

    newSocket.on('connect_error', (error) => {
      console.error('❌ Connection error:', error.message);
    });

    newSocket.on('disconnect', () => {
      console.log('✗ Disconnected from server');
    });

    newSocket.on('message', (data) => {
      setMessages((prevMessages) => [...prevMessages, data]);
      console.log('📨 Received message from', data.username, ':', data.text);
    });

    newSocket.on('error', (error) => {
      console.error('❌ Socket error:', error);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const handleLogin = (name) => {
    setUsername(name);
    if (socket) {
      socket.emit('user-login', { username: name });
    }
  };

  const handleSendMessage = (messageText) => {
    if (socket && username) {
      socket.emit('user-message', { username, text: messageText });
    }
  };

  return (
    <div className="app">
      <h1>Chat App</h1>
      {!username ? (
        <LoginComponent onLogin={handleLogin} />
      ) : (
        <ChatComponent
          username={username}
          messages={messages}
          onSendMessage={handleSendMessage}
        />
      )}
    </div>
  );
}

export default App;
