import React, { useEffect, useState, useRef } from 'react';
import { Box, Paper, Typography, List, ListItem, ListItemText, TextField, Button, Divider } from '@mui/material';
import api from '../services/api';
import { initSocket } from '../services/socket';

const AdminChatPanel = () => {
  const [chats, setChats] = useState([]);
  const [selected, setSelected] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [sendError, setSendError] = useState(null);
  const socketRef = useRef(null);

  // Load chats once
  const loadChats = async () => {
    try {
      const res = await api.get('/chats?limit=50');
      const data = res.data?.data || [];
      setChats(data);
    } catch (err) {
      console.error('Failed to load chats:', err);
    }
  };

  // Run once on mount
  useEffect(() => {
    loadChats();

    const s = initSocket();
    socketRef.current = s;

    if (s) {
      s.on('new_chat', (chat) => {
        setChats(prev => [chat, ...prev]);
      });
      s.on('chat_update', (chat) => {
        setChats(prev => prev.map(c => c._id === chat._id ? chat : c));
        setSelected(prev => (prev && prev._id === chat._id ? chat : prev));
      });
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.off('new_chat');
        socketRef.current.off('chat_update');
      }
    };
  }, []); // <-- empty array: run only once

  const handleSelect = (chat) => {
    setSelected(chat);
    setResponseText(chat.adminResponse || '');
  };

  const handleRespond = async () => {
    if (!selected) return;

    try {
      setSendError(null);
      const res = await api.put(`/chats/${selected._id}/respond`, {
        adminResponse: responseText,
        status: 'responded'
      });

      if (res.data?.success) {
        const updated = res.data.data;
        setChats(prev => prev.map(c => c._id === updated._id ? updated : c));
        setSelected(updated);
        setResponseText('');
        return;
      }

      throw new Error('Unexpected response from server while responding to chat');
    } catch (err) {
      console.error('Error responding to chat:', err);
      const status = err?.response?.status;
      const resp = err?.response?.data;
      setSendError({ message: err.message || 'Failed to send response', status, resp });

      // Dev token retry
      const DEV_TOKEN = 'local-dev-admin-token';
      if ((status === 401 || status === 403) && process.env.NODE_ENV !== 'production') {
        try {
          localStorage.setItem('adminToken', DEV_TOKEN);
          localStorage.setItem('token', DEV_TOKEN);
          const retryRes = await api.put(`/chats/${selected._id}/respond`, {
            adminResponse: responseText,
            status: 'responded'
          }, {
            headers: { Authorization: `Bearer ${DEV_TOKEN}`, 'x-local-admin': DEV_TOKEN }
          });

          if (retryRes?.data?.success) {
            const updated = retryRes.data.data;
            setChats(prev => prev.map(c => c._id === updated._id ? updated : c));
            setSelected(updated);
            setResponseText('');
            setSendError(null);
            return;
          }
        } catch (retryErr) {
          console.error('Retry with dev token failed:', retryErr);
          setSendError(prev => ({
            ...prev,
            retryErr: retryErr?.response?.data || retryErr?.message || String(retryErr)
          }));
        }
      }

      alert('Failed to send response.\nStatus: ' + (status || 'unknown') + '\n' + (resp?.message || resp || err.message));
    }
  };

  return (
    <Paper sx={{ p: 2, borderRadius: 3 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 800 }}>Live Chats</Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Box sx={{ width: 320, maxHeight: 420, overflowY: 'auto' }}>
          <List>
            {chats.map(chat => (
              <React.Fragment key={chat._id}>
                <ListItem button onClick={() => handleSelect(chat)} selected={selected?._id === chat._id}>
                  <ListItemText
                    primary={`${chat.customerName} — ${chat.customerEmail}`}
                    secondary={`${chat.message.slice(0, 80)}${chat.message.length > 80 ? '...' : ''}`}
                  />
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </Box>

        <Box sx={{ flex: 1 }}>
          {!selected ? (
            <Typography variant="body2" color="text.secondary">
              Select a chat to respond.
            </Typography>
          ) : (
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                {selected.customerName} — {selected.customerEmail}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>{selected.message}</Typography>

              <TextField
                multiline
                rows={4}
                fullWidth
                placeholder="Write a response..."
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Button variant="contained" onClick={handleRespond}>Send Response</Button>
            </Box>
          )}
        </Box>
      </Box>
    </Paper>
  );
};

export default AdminChatPanel;
