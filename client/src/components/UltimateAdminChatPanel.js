import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Avatar,
  Badge,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Chip,
  Button,
  InputAdornment,
  Tooltip,
  Fade,
  CircularProgress,
  Checkbox,
  Select,
  MenuItem,
  FormControl,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Send,
  Search,
  Person,
  AccessTime,
  CheckCircle,
  DoneAll,
  Refresh,
  MarkChatRead,
  Delete,
  SelectAll,
  Deselect,
  Message,
  Archive,
  CheckCircleOutline,
} from '@mui/icons-material';
import api from '../services/api';

const UltimateAdminChatPanel = () => {
  const messagesEndRef = useRef(null);
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedChats, setSelectedChats] = useState([]);
  const [bulkMessageOpen, setBulkMessageOpen] = useState(false);
  const [bulkMessage, setBulkMessage] = useState('');
  const [bulkSending, setBulkSending] = useState(false);

  useEffect(() => {
    loadChats();
    // Auto-refresh every 10 seconds
    const interval = setInterval(loadChats, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [selectedChat]);

  const loadChats = async () => {
    try {
      setRefreshing(true);
      const response = await api.get('/chats');
      const chatData = response.data?.data || response.data || [];
      setChats(Array.isArray(chatData) ? chatData : []);
    } catch (error) {
      console.error('Error loading chats:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (statusOverride = null) => {
    if (!newMessage.trim() || !selectedChat || sending) return;

    setSending(true);
    try {
      const response = await api.put(`/chats/${selectedChat._id}/respond`, {
        adminResponse: newMessage.trim(),
        status: statusOverride || selectedChat.status || 'responded',
      });

      if (response.data?.success) {
        const updatedChat = response.data.data;
        setChats(prev =>
          prev.map(chat => (chat._id === updatedChat._id ? updatedChat : chat))
        );
        setSelectedChat(updatedChat);
        setNewMessage('');
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  const handleStatusChange = async (chatId, newStatus) => {
    try {
      const response = await api.put(`/chats/${chatId}/status`, {
        status: newStatus,
      });

      if (response.data?.success) {
        const updatedChat = response.data.data;
        setChats(prev =>
          prev.map(chat => (chat._id === updatedChat._id ? updatedChat : chat))
        );
        if (selectedChat?._id === chatId) {
          setSelectedChat(updatedChat);
        }
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleSelectChat = (chatId) => {
    setSelectedChats(prev => {
      if (prev.includes(chatId)) {
        return prev.filter(id => id !== chatId);
      } else {
        return [...prev, chatId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedChats.length === filteredChats.length) {
      setSelectedChats([]);
    } else {
      setSelectedChats(filteredChats.map(chat => chat._id));
    }
  };

  const handleBulkMessage = async () => {
    if (!bulkMessage.trim() || selectedChats.length === 0 || bulkSending) return;

    setBulkSending(true);
    try {
      const promises = selectedChats.map(chatId =>
        api.put(`/chats/${chatId}/respond`, {
          adminResponse: bulkMessage.trim(),
          status: 'responded',
        })
      );

      await Promise.all(promises);
      await loadChats();
      setBulkMessage('');
      setBulkMessageOpen(false);
      setSelectedChats([]);
    } catch (error) {
      console.error('Error sending bulk messages:', error);
    } finally {
      setBulkSending(false);
    }
  };

  const handleBulkStatusChange = async (newStatus) => {
    if (selectedChats.length === 0) return;

    try {
      const promises = selectedChats.map(chatId =>
        api.put(`/chats/${chatId}/status`, { status: newStatus })
      );

      await Promise.all(promises);
      await loadChats();
      setSelectedChats([]);
    } catch (error) {
      console.error('Error updating bulk status:', error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const markAsRead = async (chatId) => {
    try {
      await api.put(`/chats/${chatId}/read`);
      loadChats();
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const deleteChat = async (chatId) => {
    if (!window.confirm('Are you sure you want to delete this chat?')) return;
    try {
      await api.delete(`/chats/${chatId}`);
      setChats(prev => prev.filter(chat => chat._id !== chatId));
      if (selectedChat?._id === chatId) {
        setSelectedChat(null);
      }
    } catch (error) {
      console.error('Error deleting chat:', error);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const getUnreadCount = (chat) => {
    return chat.messages?.filter(msg => msg.sender === 'customer' && !msg.read).length || 0;
  };

  const filteredChats = chats.filter(chat =>
    chat.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.customerEmail?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return '#4facfe';
      case 'responded':
        return '#43e97b';
      case 'completed':
        return '#667eea';
      case 'archived':
        return '#95a5a6';
      default:
        return '#667eea';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'responded':
        return 'Responded';
      case 'completed':
        return 'Completed';
      case 'archived':
        return 'Archived';
      default:
        return 'Active';
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Paper
      sx={{
        borderRadius: 4,
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
        border: '3px solid',
        borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
        height: 700,
        display: 'flex',
      }}
    >
      {/* Chat List */}
      <Box
        sx={{
          width: { xs: '100%', md: 350 },
          borderRight: '2px solid rgba(102, 126, 234, 0.1)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: 2,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            color: 'white',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              💬 Customer Chats
            </Typography>
            {selectedChats.length > 0 && (
              <Chip
                label={`${selectedChats.length} selected`}
                sx={{
                  background: 'white',
                  color: '#667eea',
                  fontWeight: 700,
                }}
              />
            )}
          </Box>
          <TextField
            fullWidth
            size="small"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'white' }} />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                color: 'white',
                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: 'white',
                },
              },
              '& .MuiInputBase-input::placeholder': {
                color: 'rgba(255, 255, 255, 0.7)',
              },
            }}
          />
        </Box>

        {/* Bulk Actions */}
        {filteredChats.length > 0 && (
          <Box
            sx={{
              p: 1.5,
              borderBottom: '2px solid rgba(102, 126, 234, 0.1)',
              display: 'flex',
              gap: 1,
              flexWrap: 'wrap',
            }}
          >
            <Button
              size="small"
              startIcon={selectedChats.length === filteredChats.length ? <Deselect /> : <SelectAll />}
              onClick={handleSelectAll}
              sx={{ fontSize: '0.75rem' }}
            >
              {selectedChats.length === filteredChats.length ? 'Deselect All' : 'Select All'}
            </Button>
            {selectedChats.length > 0 && (
              <>
                <Button
                  size="small"
                  startIcon={<Message />}
                  onClick={() => setBulkMessageOpen(true)}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontSize: '0.75rem',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                    },
                  }}
                >
                  Bulk Message
                </Button>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <Select
                    displayEmpty
                    value=""
                    onChange={(e) => handleBulkStatusChange(e.target.value)}
                    sx={{ fontSize: '0.75rem' }}
                  >
                    <MenuItem value="" disabled>
                      Set Status
                    </MenuItem>
                    <MenuItem value="active">Active</MenuItem>
                    <MenuItem value="responded">Responded</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                    <MenuItem value="archived">Archived</MenuItem>
                  </Select>
                </FormControl>
              </>
            )}
          </Box>
        )}

        {/* Chat List */}
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {filteredChats.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography color="text.secondary">No chats found</Typography>
            </Box>
          ) : (
            <List sx={{ p: 0 }}>
              {filteredChats.map((chat, index) => {
                const unreadCount = getUnreadCount(chat);
                const lastMessage = chat.messages?.[chat.messages.length - 1];

                return (
                  <React.Fragment key={chat._id}>
                    <ListItem
                      button
                      selected={selectedChat?._id === chat._id}
                      sx={{
                        py: 2,
                        '&.Mui-selected': {
                          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                          borderLeft: '4px solid #667eea',
                        },
                        '&:hover': {
                          background: 'rgba(102, 126, 234, 0.05)',
                        },
                      }}
                    >
                      <Checkbox
                        checked={selectedChats.includes(chat._id)}
                        onChange={() => handleSelectChat(chat._id)}
                        onClick={(e) => e.stopPropagation()}
                        sx={{ mr: 1 }}
                      />
                      <Box
                        onClick={() => {
                          setSelectedChat(chat);
                          if (unreadCount > 0) {
                            markAsRead(chat._id);
                          }
                        }}
                        sx={{ display: 'flex', flex: 1, alignItems: 'center', cursor: 'pointer' }}
                      >
                        <ListItemAvatar>
                          <Badge badgeContent={unreadCount} color="error">
                            <Avatar
                              sx={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                width: 50,
                                height: 50,
                              }}
                            >
                              <Person />
                            </Avatar>
                          </Badge>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                              <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                {chat.customerName}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {lastMessage && formatTime(lastMessage.timestamp)}
                              </Typography>
                            </Box>
                          }
                          secondary={
                            <>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  fontWeight: unreadCount > 0 ? 700 : 400,
                                  mb: 0.5,
                                }}
                              >
                                {lastMessage?.message || 'No messages yet'}
                              </Typography>
                              <Chip
                                label={getStatusLabel(chat.status || 'active')}
                                size="small"
                                sx={{
                                  background: getStatusColor(chat.status || 'active'),
                                  color: 'white',
                                  fontWeight: 700,
                                  fontSize: '0.7rem',
                                  height: 20,
                                }}
                              />
                            </>
                          }
                        />
                      </Box>
                    </ListItem>
                    {index < filteredChats.length - 1 && <Divider />}
                  </React.Fragment>
                );
              })}
            </List>
          )}
        </Box>

        {/* Refresh Button */}
        <Box sx={{ p: 2, borderTop: '2px solid rgba(102, 126, 234, 0.1)' }}>
          <Button
            fullWidth
            startIcon={refreshing ? <CircularProgress size={20} /> : <Refresh />}
            onClick={loadChats}
            disabled={refreshing}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontWeight: 700,
              '&:hover': {
                background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
              },
            }}
          >
            {refreshing ? 'Refreshing...' : 'Refresh Chats'}
          </Button>
        </Box>
      </Box>

      {/* Chat Messages */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {!selectedChat ? (
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              p: 4,
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: '#667eea' }}>
              Select a chat to start messaging
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Choose a customer from the list to view and respond to their messages
            </Typography>
          </Box>
        ) : (
          <>
            {/* Chat Header */}
            <Box
              sx={{
                p: 2,
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                borderBottom: '2px solid rgba(102, 126, 234, 0.2)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    width: 50,
                    height: 50,
                  }}
                >
                  <Person />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {selectedChat.customerName}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {selectedChat.customerEmail}
                  </Typography>
                  <Box sx={{ mt: 0.5 }}>
                    <FormControl size="small" sx={{ minWidth: 150 }}>
                      <Select
                        value={selectedChat.status || 'active'}
                        onChange={(e) => handleStatusChange(selectedChat._id, e.target.value)}
                        sx={{
                          fontSize: '0.8rem',
                          height: 30,
                          background: getStatusColor(selectedChat.status || 'active'),
                          color: 'white',
                          fontWeight: 700,
                          '& .MuiOutlinedInput-notchedOutline': {
                            border: 'none',
                          },
                          '& .MuiSvgIcon-root': {
                            color: 'white',
                          },
                        }}
                      >
                        <MenuItem value="active">🟢 Active</MenuItem>
                        <MenuItem value="responded">✅ Responded</MenuItem>
                        <MenuItem value="completed">🎉 Completed</MenuItem>
                        <MenuItem value="archived">📦 Archived</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </Box>
              </Box>
              <Box>
                <Tooltip title="Mark all as read">
                  <IconButton onClick={() => markAsRead(selectedChat._id)}>
                    <MarkChatRead />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete chat">
                  <IconButton onClick={() => deleteChat(selectedChat._id)} sx={{ color: '#e53e3e' }}>
                    <Delete />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {/* Messages */}
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                p: 3,
                background: 'linear-gradient(180deg, rgba(102, 126, 234, 0.03) 0%, rgba(240, 147, 251, 0.03) 100%)',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              {selectedChat.messages?.map((msg, index) => (
                <Fade key={index} in={true} timeout={300}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: msg.sender === 'admin' ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <Box
                      sx={{
                        maxWidth: '70%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: msg.sender === 'admin' ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <Paper
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          background:
                            msg.sender === 'admin'
                              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                              : 'white',
                          color: msg.sender === 'admin' ? 'white' : 'text.primary',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                        }}
                      >
                        <Typography variant="body1">{msg.message}</Typography>
                      </Paper>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5, px: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </Typography>
                        {msg.read && <DoneAll sx={{ fontSize: 14, color: '#4facfe' }} />}
                      </Box>
                    </Box>
                  </Box>
                </Fade>
              ))}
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
              <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<CheckCircleOutline />}
                  onClick={() => handleStatusChange(selectedChat._id, 'completed')}
                  sx={{ fontSize: '0.75rem' }}
                >
                  Mark Completed
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Archive />}
                  onClick={() => handleStatusChange(selectedChat._id, 'archived')}
                  sx={{ fontSize: '0.75rem' }}
                >
                  Archive
                </Button>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  multiline
                  maxRows={3}
                  placeholder="Type your reply..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={sending}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                    },
                  }}
                />
                <IconButton
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || sending}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    width: 56,
                    height: 56,
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                      transform: 'scale(1.1)',
                    },
                    '&:disabled': {
                      background: '#ccc',
                    },
                  }}
                >
                  {sending ? <CircularProgress size={24} sx={{ color: 'white' }} /> : <Send />}
                </IconButton>
              </Box>
            </Box>
          </>
        )}
      </Box>

      {/* Bulk Message Dialog */}
      <Dialog
        open={bulkMessageOpen}
        onClose={() => setBulkMessageOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            fontWeight: 800,
          }}
        >
          📨 Send Bulk Message
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Send a message to {selectedChats.length} selected customer{selectedChats.length > 1 ? 's' : ''}
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Type your message to all selected customers..."
            value={bulkMessage}
            onChange={(e) => setBulkMessage(e.target.value)}
            disabled={bulkSending}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setBulkMessageOpen(false)}
            disabled={bulkSending}
          >
            Cancel
          </Button>
          <Button
            onClick={handleBulkMessage}
            disabled={!bulkMessage.trim() || bulkSending}
            variant="contained"
            startIcon={bulkSending ? <CircularProgress size={20} /> : <Send />}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              fontWeight: 700,
              '&:hover': {
                background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
              },
            }}
          >
            {bulkSending ? 'Sending...' : 'Send to All'}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default UltimateAdminChatPanel;
