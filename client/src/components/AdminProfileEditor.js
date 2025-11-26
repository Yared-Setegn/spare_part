import React, { useEffect, useState } from 'react';
import { Box, TextField, Button, Avatar, Typography } from '@mui/material';
import api from '../services/api';

const AdminProfileEditor = ({ onUpdated }) => {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [bio, setBio] = useState('');
  const [imageFile, setImageFile] = useState(null);

  const load = async () => {
    try {
      const res = await api.get('/auth/me');
      if (res.data && res.data.success) {
        const u = res.data.data;
        setUser(u);
        setName(u.name || '');
        setPhone(u.phone || '');
        setAddress(u.address || '');
        setBio(u.bio || '');
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
    }
  };

  useEffect(() => { load(); }, []);

  const handleFile = (e) => {
    const f = e.target.files && e.target.files[0];
    setImageFile(f || null);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const form = new FormData();
      form.append('name', name);
      form.append('phone', phone);
      form.append('address', address);
      form.append('bio', bio);
      if (imageFile) form.append('profileImage', imageFile);

      const res = await api.put('/auth/profile', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data && res.data.success) {
        const updated = res.data.data;
        // persist small user info for client
        try { localStorage.setItem('userInfo', JSON.stringify(updated)); } catch (e) {}
        setUser(updated);
        if (onUpdated) onUpdated(updated);
        alert('Profile updated successfully');
      }
    } catch (err) {
      console.error('Failed to update profile:', err);
      alert('Failed to update profile: ' + (err?.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <Typography variant="body2">Loading profile...</Typography>;
  }

  return (
    <Box display="flex" gap={3} alignItems="flex-start">
      <Box display="flex" flexDirection="column" alignItems="center">
        <Avatar src={user.profileImage || ''} sx={{ width: 140, height: 140, mb: 1 }} />
        <input id="admin-profile-image" type="file" accept="image/*" onChange={handleFile} style={{ display: 'block' }} />
      </Box>
      <Box sx={{ flex: 1 }}>
        <TextField label="Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
        <TextField label="Phone" fullWidth value={phone} onChange={(e) => setPhone(e.target.value)} sx={{ mb: 2 }} />
        <TextField label="Address" fullWidth value={address} onChange={(e) => setAddress(e.target.value)} sx={{ mb: 2 }} />
        <TextField label="Background / Bio" multiline rows={4} fullWidth value={bio} onChange={(e) => setBio(e.target.value)} sx={{ mb: 2 }} />
        <Box display="flex" gap={2}>
          <Button variant="contained" onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save Profile'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AdminProfileEditor;
