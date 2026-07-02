import React, { useState, useRef, useEffect } from 'react';

function ChatComponent({ username, messages, onSendMessage }) {
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    const trimmedMessage = messageText.trim();
    if (!trimmedMessage) return;
    onSendMessage(trimmedMessage);
    setMessageText('');
  };

  return (
    <div className="chat-container">
      <div className="user-display">Logged in as: {username}</div>
      <div className="messages-container">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            <strong>{msg.username}:</strong> {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSendMessage} className="message-input-group">
        <input
          type="text"
          placeholder="Enter your message"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default ChatComponent;
