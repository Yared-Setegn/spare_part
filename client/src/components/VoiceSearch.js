import React, { useState } from 'react';
import { IconButton, Tooltip, Box, Typography } from '@mui/material';
import { Mic, MicOff } from '@mui/icons-material';

const VoiceSearch = ({ onSearch }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice search is not supported in your browser. Please try Chrome or Edge.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      onSearch(text);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Tooltip title={isListening ? 'Listening...' : 'Voice Search'}>
        <IconButton
          onClick={startListening}
          disabled={isListening}
          sx={{
            background: isListening 
              ? 'linear-gradient(135deg, #e53e3e 0%, #fc8181 100%)'
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            '&:hover': {
              transform: 'scale(1.1)',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
            },
            transition: 'all 0.3s ease',
            animation: isListening ? 'pulse 1.5s infinite' : 'none',
            '@keyframes pulse': {
              '0%': {
                boxShadow: '0 0 0 0 rgba(229, 62, 62, 0.7)',
              },
              '70%': {
                boxShadow: '0 0 0 10px rgba(229, 62, 62, 0)',
              },
              '100%': {
                boxShadow: '0 0 0 0 rgba(229, 62, 62, 0)',
              },
            },
          }}
        >
          {isListening ? <MicOff /> : <Mic />}
        </IconButton>
      </Tooltip>
      {isListening && (
        <Typography variant="caption" sx={{ color: '#e53e3e', fontWeight: 600 }}>
          Listening...
        </Typography>
      )}
    </Box>
  );
};

export default VoiceSearch;
