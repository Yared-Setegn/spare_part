import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Avatar,
  Badge,
  Chip,
  Tooltip,
  Zoom,
  Fab,
  Divider,
  CircularProgress,
  Fade,
} from '@mui/material';
import {
  Chat,
  Close,
  Send,
  AttachFile,
  EmojiEmotions,
  MoreVert,
  CheckCircle,
  DoneAll,
  AccessTime,
  Person,
  SupportAgent,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const UltimateLiveChat = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [customerInfo, setCustomerInfo] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    // Check if customer is registered
    const stored = localStorage.getItem('customerInfo');
    if (stored) {
      try {
        const info = JSON.parse(stored);
        setCustomerInfo(info);
        setIsRegistered(true);
        loadMessages(info.email);
      } catch (error) {
        console.error('Error parsing customer info:', error);
      }
    }

    // Listen for external open events
    const handleOpen = () => {
      if (isRegistered) {
        setOpen(true);
      } else {
        navigate('/register');
      }
    };
    window.addEventListener('openLiveChat', handleOpen);
    return () => window.removeEventListener('openLiveChat', handleOpen);
  }, [isRegistered, navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (open && isRegistered) {
      // Mark messages as read when chat is opened
      setUnreadCount(0);
      // Simulate checking for new messages every 5 seconds
      const interval = setInterval(() => {
        if (customerInfo) {
          checkForNewMessages();
        }
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [open, isRegistered, customerInfo]);

  const loadMessages = async (email) => {
    try {
      const response = await api.get(`/chats/customer/${email}`);
      const chats = response.data?.data || response.data || [];
      if (Array.isArray(chats) && chats.length > 0) {
        setMessages(chats[0].messages || []);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
      // Initialize with empty messages if no chats exist yet
      setMessages([]);
    }
  };

  const checkForNewMessages = async () => {
    if (!customerInfo) return;
    try {
      const response = await api.get(`/chats/customer/${customerInfo.email}`);
      const chats = response.data?.data || response.data || [];
      if (Array.isArray(chats) && chats.length > 0) {
        const newMessages = chats[0].messages || [];
        if (newMessages.length > messages.length) {
          setMessages(newMessages);
          if (!open) {
            setUnreadCount(prev => prev + (newMessages.length - messages.length));
          }
          // Simulate admin typing
          if (newMessages[newMessages.length - 1].sender === 'admin') {
            setIsTyping(true);
            setTimeout(() => setIsTyping(false), 2000);
          }
        }
      }
    } catch (error) {
      console.error('Error checking messages:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!newMessage.trim() || !customerInfo || isSending) return;

    setIsSending(true);
    const messageData = {
      customerName: customerInfo.name,
      customerEmail: customerInfo.email,
      message: newMessage.trim(),
    };

    // Optimistic update
    const tempMessage = {
      sender: 'customer',
      message: newMessage.trim(),
      timestamp: new Date().toISOString(),
      status: 'sending',
    };
    setMessages(prev => [...prev, tempMessage]);
    setNewMessage('');

    try {
      const response = await api.post('/chats', messageData);
      if (response.data?.success) {
        // Update with actual message from server
        const chat = response.data.data;
        setMessages(chat.messages || []);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Update message status to failed
      setMessages(prev =>
        prev.map(msg =>
          msg.timestamp === tempMessage.timestamp
            ? { ...msg, status: 'failed' }
            : msg
        )
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getMessageStatus = (message) => {
    if (message.status === 'sending') {
      return <AccessTime sx={{ fontSize: 14, color: '#999' }} />;
    }
    if (message.status === 'failed') {
      return <Close sx={{ fontSize: 14, color: '#e53e3e' }} />;
    }
    if (message.read) {
      return <DoneAll sx={{ fontSize: 14, color: '#4facfe' }} />;
    }
    return <CheckCircle sx={{ fontSize: 14, color: '#999' }} />;
  };

  if (!isRegistered) {
    return (
      <Tooltip title="Register to use live chat" placement="left">
        <Fab
          onClick={() => navigate('/register')}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1200,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            width: 70,
            height: 70,
            boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
            '&:hover': {
              transform: 'scale(1.1)',
              boxShadow: '0 12px 35px rgba(102, 126, 234, 0.7)',
            },
            transition: 'all 0.3s ease',
            animation: 'pulse 2s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': {
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
              },
              '50%': {
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.8), 0 0 0 20px rgba(102, 126, 234, 0)',
              },
            },
          }}
        >
          <Chat sx={{ fontSize: 32 }} />
        </Fab>
      </Tooltip>
    );
  }

  return (
    <>
      {/* Chat Button */}
      {!open && (
        <Zoom in={!open}>
          <Badge
            badgeContent={unreadCount}
            color="error"
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              zIndex: 1200,
            }}
          >
            <Fab
              onClick={() => setOpen(true)}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                width: 70,
                height: 70,
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
                '&:hover': {
                  transform: 'scale(1.1) rotate(10deg)',
                  boxShadow: '0 12px 35px rgba(102, 126, 234, 0.7)',
                },
                transition: 'all 0.3s ease',
                animation: unreadCount > 0 ? 'shake 0.5s ease-in-out infinite' : 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': {
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
                  },
                  '50%': {
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.8), 0 0 0 20px rgba(102, 126, 234, 0)',
                  },
                },
                '@keyframes shake': {
                  '0%, 100%': { transform: 'rotate(0deg)' },
                  '25%': { transform: 'rotate(-10deg)' },
                  '75%': { transform: 'rotate(10deg)' },
                },
              }}
            >
              <Chat sx={{ fontSize: 32 }} />
            </Fab>
          </Badge>
        </Zoom>
      )}

      {/* Chat Window */}
      <Zoom in={open}>
        <Paper
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            width: { xs: 'calc(100vw - 48px)', sm: 400 },
            height: { xs: 'calc(100vh - 100px)', sm: 600 },
            zIndex: 1200,
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)',
            border: '3px solid',
            borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header */}
          <Box
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
              color: 'white',
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                variant="dot"
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: isOnline ? '#11998e' : '#999',
                    boxShadow: '0 0 0 2px white',
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 50,
                    height: 50,
                    border: '3px solid white',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  }}
                >
                  <SupportAgent sx={{ fontSize: 32 }} />
                </Avatar>
              </Badge>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.1rem' }}>
                  Support Team
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  {isOnline ? 'Online' : 'Offline'} • {isTyping ? 'Typing...' : 'Available'}
                </Typography>
              </Box>
            </Box>
            <Box>
              <IconButton sx={{ color: 'white' }}>
                <MoreVert />
              </IconButton>
              <IconButton onClick={() => setOpen(false)} sx={{ color: 'white' }}>
                <Close />
              </IconButton>
            </Box>
          </Box>

          {/* Messages */}
          <Box
            sx={{
              flex: 1,
              overflowY: 'auto',
              p: 2,
              background: 'linear-gradient(180deg, rgba(102, 126, 234, 0.03) 0%, rgba(240, 147, 251, 0.03) 100%)',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {messages.length === 0 ? (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  textAlign: 'center',
                  opacity: 0.6,
                }}
              >
                <Chat sx={{ fontSize: 80, color: '#667eea', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  Start a conversation
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  We typically reply within minutes
                </Typography>
              </Box>
            ) : (
              messages.map((msg, index) => (
                <Fade key={index} in={true} timeout={300}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: msg.sender === 'customer' ? 'flex-end' : 'flex-start',
                      alignItems: 'flex-end',
                      gap: 1,
                    }}
                  >
                    {msg.sender === 'admin' && (
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        }}
                      >
                        <SupportAgent sx={{ fontSize: 20 }} />
                      </Avatar>
                    )}
                    <Box
                      sx={{
                        maxWidth: '70%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: msg.sender === 'customer' ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <Paper
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          background:
                            msg.sender === 'customer'
                              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                              : 'white',
                          color: msg.sender === 'customer' ? 'white' : 'text.primary',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                          borderBottomRightRadius: msg.sender === 'customer' ? 0 : 12,
                          borderBottomLeftRadius: msg.sender === 'admin' ? 0 : 12,
                        }}
                      >
                        <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>
                          {msg.message}
                        </Typography>
                      </Paper>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                          mt: 0.5,
                          px: 1,
                        }}
                      >
                        <Typography variant="caption" color="text.secondary">
                          {formatTime(msg.timestamp)}
                        </Typography>
                        {msg.sender === 'customer' && getMessageStatus(msg)}
                      </Box>
                    </Box>
                    {msg.sender === 'customer' && (
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          background: 'linear-gradient(135deg, #f093fb 0%, #4facfe 100%)',
                        }}
                      >
                        <Person sx={{ fontSize: 20 }} />
                      </Avatar>
                    )}
                  </Box>
                </Fade>
              ))
            )}

            {/* Typing Indicator */}
            {isTyping && (
              <Fade in={isTyping}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    }}
                  >
                    <SupportAgent sx={{ fontSize: 20 }} />
                  </Avatar>
                  <Paper
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: 'white',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                      display: 'flex',
                      gap: 0.5,
                    }}
                  >
                    {[0, 1, 2].map((i) => (
                      <Box
                        key={i}
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: '#667eea',
                          animation: `bounce 1.4s ease-in-out ${i * 0.2}s infinite`,
                          '@keyframes bounce': {
                            '0%, 60%, 100%': { transform: 'translateY(0)' },
                            '30%': { transform: 'translateY(-10px)' },
                          },
                        }}
                      />
                    ))}
                  </Paper>
                </Box>
              </Fade>
            )}

            <div ref={messagesEndRef} />
          </Box>

          {/* Input */}
          <Box
            sx={{
              p: 2,
              background: 'white',
              borderTop: '2px solid rgba(102, 126, 234, 0.1)',
            }}
          >
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
              <IconButton
                sx={{
                  color: '#667eea',
                  '&:hover': {
                    background: 'rgba(102, 126, 234, 0.1)',
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <EmojiEmotions />
              </IconButton>
              <IconButton
                sx={{
                  color: '#667eea',
                  '&:hover': {
                    background: 'rgba(102, 126, 234, 0.1)',
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <AttachFile />
              </IconButton>
              <TextField
                fullWidth
                multiline
                maxRows={3}
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isSending}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    '&:hover fieldset': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                      borderWidth: 2,
                    },
                  },
                }}
              />
              <IconButton
                onClick={handleSend}
                disabled={!newMessage.trim() || isSending}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  width: 48,
                  height: 48,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                    transform: 'scale(1.1) rotate(15deg)',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  },
                  '&:disabled': {
                    background: '#ccc',
                    color: 'white',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {isSending ? <CircularProgress size={24} sx={{ color: 'white' }} /> : <Send />}
              </IconButton>
            </Box>
          </Box>
        </Paper>
      </Zoom>
    </>
  );
};

export default UltimateLiveChat;
