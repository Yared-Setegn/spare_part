/**
 * Product Rating Component
 * Star rating system with reviews and comments
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Rating,
  TextField,
  Button,
  Paper,
  Avatar,
  Divider,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Star,
  StarBorder,
  Send,
  ThumbUp,
  ThumbDown,
  Person,
  Verified,
} from '@mui/icons-material';
import api from '../services/api';

const StyledRating = styled(Rating)({
  '& .MuiRating-iconFilled': {
    color: '#ffc107',
  },
  '& .MuiRating-iconHover': {
    color: '#ffc107',
  },
});

const ReviewCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  borderRadius: 12,
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(102, 126, 234, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.2)',
  },
}));

const ProductRating = ({ productId, productName }) => {
  const [rating, setRating] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [userRating, setUserRating] = useState(0);
  const [reviewerName, setReviewerName] = useState('');
  const [filterRating, setFilterRating] = useState('all');
  const [loading, setLoading] = useState(false);

  const fetchReviews = async () => {
    try {
      // In real app, fetch from API
      // For now, use mock data
      const mockReviews = [
        {
          id: 1,
          name: 'John Doe',
          rating: 5,
          comment: 'Excellent product! Very high quality and fast delivery.',
          date: '2024-01-15',
          helpful: 12,
          verified: true,
        },
        {
          id: 2,
          name: 'Sarah Smith',
          rating: 4,
          comment: 'Good quality, but delivery took a bit longer than expected.',
          date: '2024-01-10',
          helpful: 8,
          verified: true,
        },
        {
          id: 3,
          name: 'Mike Johnson',
          rating: 5,
          comment: 'Perfect fit and excellent quality. Highly recommended!',
          date: '2024-01-08',
          helpful: 15,
          verified: false,
        },
      ];
      setReviews(mockReviews);
      // Calculate rating immediately
      if (mockReviews.length > 0) {
        const total = mockReviews.reduce((sum, review) => sum + review.rating, 0);
        setRating(total / mockReviews.length);
      } else {
        setRating(0);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setReviews([]);
      setRating(0);
    }
  };

  useEffect(() => {
    if (productId) {
      fetchReviews();
    }
  }, [productId]);

  useEffect(() => {
    if (reviews.length > 0) {
      const total = reviews.reduce((sum, review) => sum + review.rating, 0);
      setRating(total / reviews.length);
    } else {
      setRating(0);
    }
  }, [reviews]);

  const handleSubmitReview = async () => {
    if (!userRating || !reviewText.trim() || !reviewerName.trim()) {
      return;
    }

    setLoading(true);
    try {
      const newReview = {
        id: Date.now(),
        name: reviewerName,
        rating: userRating,
        comment: reviewText,
        date: new Date().toISOString().split('T')[0],
        helpful: 0,
        verified: false,
      };

      setReviews([newReview, ...reviews]);
      setOpenDialog(false);
      setReviewText('');
      setUserRating(0);
      setReviewerName('');
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredReviews = filterRating === 'all'
    ? reviews
    : reviews.filter(r => r.rating === parseInt(filterRating));

  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: reviews.length > 0
      ? (reviews.filter(r => r.rating === star).length / reviews.length) * 100
      : 0,
  }));

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 800, color: '#667eea' }}>
        ⭐ Customer Reviews
      </Typography>

      {/* Rating Summary */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
          border: '1px solid rgba(102, 126, 234, 0.2)',
        }}
      >
        <Box display="flex" alignItems="center" gap={3} flexWrap="wrap">
          <Box textAlign="center">
            <Typography variant="h2" sx={{ fontWeight: 900, color: '#667eea' }}>
              {rating.toFixed(1)}
            </Typography>
            <StyledRating
              value={rating}
              readOnly
              precision={0.1}
              size="large"
            />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
            </Typography>
          </Box>

          <Box flex={1} minWidth={200}>
            {ratingDistribution.map(({ star, count, percentage }) => (
              <Box key={star} display="flex" alignItems="center" gap={2} mb={1}>
                <Typography variant="body2" sx={{ minWidth: 40 }}>
                  {star} ⭐
                </Typography>
                <Box flex={1} sx={{ height: 8, background: 'rgba(0,0,0,0.1)', borderRadius: 4, overflow: 'hidden' }}>
                  <Box
                    sx={{
                      height: '100%',
                      width: `${percentage}%`,
                      background: 'linear-gradient(90deg, #ffc107 0%, #ff9800 100%)',
                      transition: 'width 0.5s ease',
                    }}
                  />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 30 }}>
                  {count}
                </Typography>
              </Box>
            ))}
          </Box>

          <Button
            variant="contained"
            onClick={() => setOpenDialog(true)}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              px: 4,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
              },
            }}
          >
            Write a Review
          </Button>
        </Box>
      </Paper>

      {/* Filter Reviews */}
      <Box display="flex" gap={2} mb={3} alignItems="center" flexWrap="wrap">
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          Filter by Rating:
        </Typography>
        <Chip
          label="All"
          onClick={() => setFilterRating('all')}
          color={filterRating === 'all' ? 'primary' : 'default'}
          sx={{ cursor: 'pointer' }}
        />
        {[5, 4, 3, 2, 1].map(star => (
          <Chip
            key={star}
            label={`${star} ⭐`}
            onClick={() => setFilterRating(star.toString())}
            color={filterRating === star.toString() ? 'primary' : 'default'}
            sx={{ cursor: 'pointer' }}
          />
        ))}
      </Box>

      {/* Reviews List */}
      <Box>
        {filteredReviews.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
            <Typography variant="body1" color="text.secondary">
              No reviews yet. Be the first to review!
            </Typography>
          </Paper>
        ) : (
          filteredReviews.map((review) => (
            <ReviewCard key={review.id}>
              <Box display="flex" gap={2}>
                <Avatar sx={{ bgcolor: '#667eea' }}>
                  <Person />
                </Avatar>
                <Box flex={1}>
                  <Box display="flex" alignItems="center" gap={1} mb={1}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {review.name}
                    </Typography>
                    {review.verified && (
                      <Chip
                        icon={<Verified sx={{ fontSize: 14 }} />}
                        label="Verified Purchase"
                        size="small"
                        sx={{ height: 20, fontSize: '0.7rem' }}
                      />
                    )}
                    <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                      {review.date}
                    </Typography>
                  </Box>
                  <StyledRating value={review.rating} readOnly size="small" />
                  <Typography variant="body1" sx={{ mt: 1, mb: 1 }}>
                    {review.comment}
                  </Typography>
                  <Box display="flex" gap={1} alignItems="center">
                    <Typography variant="caption" color="text.secondary">
                      Helpful?
                    </Typography>
                    <IconButton size="small">
                      <ThumbUp fontSize="small" />
                    </IconButton>
                    <Typography variant="caption">{review.helpful}</Typography>
                    <IconButton size="small">
                      <ThumbDown fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            </ReviewCard>
          ))
        )}
      </Box>

      {/* Review Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#667eea' }}>
          Write a Review for {productName}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Your Name"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Box mb={2}>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                Your Rating:
              </Typography>
              <StyledRating
                value={userRating}
                onChange={(e, newValue) => setUserRating(newValue)}
                size="large"
              />
            </Box>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Your Review"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Share your experience with this product..."
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmitReview}
            disabled={!userRating || !reviewText.trim() || !reviewerName.trim() || loading}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
              },
            }}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductRating;

