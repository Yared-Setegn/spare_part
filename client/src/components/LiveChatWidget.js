/**
 * Live Chat Widget Component
 * Simple chat widget - only registered customers can chat
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Fab,
  Collapse,
  Button,
  CircularProgress,
} from '@mui/material';
import {
  Chat,
  Send,
  Close,
  Minimize,
  Lock,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import api from '../services/api';
import { initSocket, getSocket } from '../services/socket';

const ChatFab = styled(Fab)({
  position: 'fixed',
  bottom: 24,
  right: 24,
  zIndex: 1000,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  '&:hover': {
    transform: 'scale(1.1)',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
  },
  transition: 'all 0.3s ease',
});

const ChatWindow = styled(Paper)({
  position: 'fixed',
  bottom: 100,
  right: 24,
  width: 350,
  maxHeight: 500,
  zIndex: 1000,
  borderRadius: 16,
  overflow: 'hidden',
  boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
});

const LiveChatWidget = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [customerInfo, setCustomerInfo] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Check if customer is registered
    const stored = localStorage.getItem('customerInfo');
    if (stored) {
      try {
        const info = JSON.parse(stored);
        setCustomerInfo(info);
        setIsRegistered(true);
        loadChatHistory();
      } catch (error) {
        console.error('Error parsing customer info:', error);
        localStorage.removeItem('customerInfo');
      }
    }
  }, []);

  useEffect(() => {
    // Initialize socket and join customer room for real-time updates
    if (!isRegistered || !customerInfo?.customerEmail) return;
    const socket = initSocket();
    if (!socket) return;
    // join a room specific to this customer email (server uses same key)
    socket.emit('join_room', { room: `customer:${customerInfo.customerEmail}` });

    const onResponse = (chat) => {
      try {
        if (chat.customerEmail === customerInfo.customerEmail) {
          // append admin response to messages if it matches
          setMessages(prev => {
            // find existing message by id
            const idx = prev.findIndex(m => String(m.id) === String(chat._id));
            const msgObj = {
              id: chat._id,
              text: chat.message,
              isCustomer: true,
              date: new Date(chat.createdAt),
              adminResponse: chat.adminResponse,
            };
            if (idx === -1) {
              return [...prev, msgObj];
            }
            return prev.map(m => (String(m.id) === String(chat._id) ? { ...m, adminResponse: chat.adminResponse } : m));
          });
        }
      } catch (err) {
        console.error('Error handling chat_response:', err);
      }
    };

    socket.on('chat_response', onResponse);
    socket.on('chat_created', (chat) => {
      // server emits created chat; ensure it's for this customer
      if (chat.customerEmail === customerInfo.customerEmail) {
        setMessages(prev => [...prev, {
          id: chat._id,
          text: chat.message,
          isCustomer: true,
          date: new Date(chat.createdAt),
          adminResponse: chat.adminResponse,
        }]);
      }
    });

    return () => {
      socket.off('chat_response', onResponse);
      socket.off('chat_created');
    };
  }, [isRegistered, customerInfo]);

  useEffect(() => {
    // Allow external components to open the chat by dispatching a window event
    const onOpen = () => handleOpen();
    window.addEventListener('openLiveChat', onOpen);
    return () => window.removeEventListener('openLiveChat', onOpen);
  }, [isRegistered, customerInfo, messages]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = async () => {
    if (!customerInfo?.customerEmail) return;
    
    try {
      const response = await api.get(`/chats/customer/${customerInfo.customerEmail}`);
      if (response.data.success) {
        const chatMessages = response.data.data.flatMap((chat) => {
          const msgs = [{
            id: chat._id,
            text: chat.message,
            isCustomer: true,
            date: new Date(chat.createdAt),
            adminResponse: chat.adminResponse,
          }];
          return msgs;
        });
        setMessages(chatMessages);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const handleOpen = () => {
    if (!isRegistered) {
      // Redirect to registration page
      navigate('/register');
      return;
    }
    setOpen(true);
    setMinimized(false);
    if (messages.length === 0) {
      loadChatHistory();
    }
  };

  const handleSend = async () => {
    if (!message.trim() || !isRegistered || !customerInfo) return;

    const messageText = message.trim();
    setMessage('');
    setSending(true);

    // Add customer message to UI immediately
    const tempMessage = {
      id: Date.now(),
      text: messageText,
      isCustomer: true,
      date: new Date(),
    };
    setMessages((prev) => [...prev, tempMessage]);

    try {
      const response = await api.post('/chats', {
        customerId: customerInfo.customerId,
        customerName: customerInfo.customerName,
        customerEmail: customerInfo.customerEmail,
        customerPhone: customerInfo.customerPhone || '',
        message: messageText,
      });

      if (response.data.success) {
        // Update message with server response
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === tempMessage.id
              ? {
                  ...msg,
                  id: response.data.data._id,
                  date: new Date(response.data.data.createdAt),
                }
              : msg
          )
        );
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => prev.filter((msg) => msg.id !== tempMessage.id));
      alert('Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <ChatFab onClick={handleOpen} color="primary">
        {open ? <Close /> : <Chat />}
      </ChatFab>

      <Collapse in={open && !minimized} orientation="vertical">
        <ChatWindow>
          <Box
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              p: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography variant="h6" fontWeight={700}>
              💬 Live Chat Support
            </Typography>
            <IconButton
              size="small"
              onClick={() => setMinimized(true)}
              sx={{ color: 'white' }}
            >
              <Minimize />
            </IconButton>
          </Box>

          {!isRegistered ? (
            // Registration Required View
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Lock sx={{ fontSize: 60, color: '#667eea', mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: '#667eea' }}>
                Registration Required
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Please register to access live chat support and receive feedback from our admin team.
              </Typography>
              <Button
                variant="contained"
                fullWidth
                onClick={() => navigate('/register')}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  py: 1.5,
                  fontWeight: 700,
                  textTransform: 'none',
                  borderRadius: 2,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Go to Registration
              </Button>
            </Box>
          ) : (
            // Chat Interface for Registered Users
            <>
              <Box sx={{ p: 2, height: 300, overflowY: 'auto' }}>
                {messages.length === 0 ? (
                  <Box
                    sx={{
                      mb: 2,
                      p: 2,
                      borderRadius: 2,
                      background: 'rgba(102, 126, 234, 0.1)',
                    }}
                  >
                    <Typography variant="body2">
                      👋 Hello {customerInfo?.customerName}! How can we help you today?
                    </Typography>
                  </Box>
                ) : (
                  messages.map((msg) => (
                    <Box key={msg.id} sx={{ mb: 2 }}>
                      <Box
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          mb: 1,
                        }}
                      >
                        <Typography variant="body2">{msg.text}</Typography>
                      </Box>
                      {msg.adminResponse && (
                        <Box
                          sx={{
                            p: 1.5,
                            borderRadius: 2,
                            background: 'rgba(102, 126, 234, 0.1)',
                            ml: 2,
                          }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            Admin:
                          </Typography>
                          <Typography variant="body2">{msg.adminResponse}</Typography>
                        </Box>
                      )}
                    </Box>
                  ))
                )}
                <div ref={messagesEndRef} />
              </Box>

              <Box sx={{ p: 2, borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                <Box display="flex" gap={1}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    disabled={sending}
                    sx={{ borderRadius: 2 }}
                  />
                  <IconButton
                    onClick={handleSend}
                    disabled={!message.trim() || sending}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                      },
                      '&:disabled': {
                        background: 'rgba(0,0,0,0.1)',
                        color: 'rgba(0,0,0,0.3)',
                      },
                    }}
                  >
                    {sending ? <CircularProgress size={20} /> : <Send />}
                  </IconButton>
                </Box>
              </Box>
            </>
          )}
        </ChatWindow>
      </Collapse>
    </>
  );
};

export default LiveChatWidget;
