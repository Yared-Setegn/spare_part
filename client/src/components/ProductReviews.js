/**
 * Product Reviews & Rating System
 */

import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Rating, Button, TextField, Avatar, Paper,
  Divider, Chip, LinearProgress, Dialog, DialogTitle, DialogContent,
  DialogActions, IconButton, Alert
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { 
  Star, StarBorder, ThumbUp, ThumbDown, VerifiedUser,
  Close, FilterList, Sort
} from '@mui/icons-material';
import api from '../services/api';

const ReviewCard = styled(Paper)(({ theme }) => ({
  padding: 20,
  marginBottom: 16,
  borderRadius: 16,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(0,0,0,0.08)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
  }
}));

const RatingBar = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  marginBottom: 8,
}));

const ProductReviews = ({ productId, productName }) => {
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [ratingDistribution, setRatingDistribution] = useState([0, 0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 0, comment: '', name: '', email: '' });
  const [sortBy, setSortBy] = useState('newest');
  const [filterRating, setFilterRating] = useState(0);

  useEffect(() => {
    fetchReviews();
  }, [productId, sortBy, filterRating]);

  const fetchReviews = async () => {
    try {
      const response = await api.get(`/products/${productId}/reviews?sort=${sortBy}&rating=${filterRating}`);
      if (response.data?.success) {
        setReviews(response.data.data.reviews);
        setAverageRating(response.data.data.averageRating);
        setRatingDistribution(response.data.data.ratingDistribution);
      }
    } catch (error) {
      // Mock data for demo
      setReviews([
        {
          _id: '1',
          name: 'Ahmed K.',
          rating: 5,
          comment: 'Excellent quality! Perfect fit for my Toyota Corolla. Fast delivery too.',
          createdAt: new Date(Date.now() - 86400000 * 2),
          verified: true,
          helpful: 12,
          notHelpful: 1
        },
        {
          _id: '2',
          name: 'Sarah M.',
          rating: 4,
          comment: 'Good product, but packaging could be better. Works as expected.',
          createdAt: new Date(Date.now() - 86400000 * 5),
          verified: false,
          helpful: 8,
          notHelpful: 2
        },
        {
          _id: '3',
          name: 'Michael T.',
          rating: 5,
          comment: 'Outstanding service and product quality. Highly recommended!',
          createdAt: new Date(Date.now() - 86400000 * 10),
          verified: true,
          helpful: 15,
          notHelpful: 0
        }
      ]);
      setAverageRating(4.7);
      setRatingDistribution([0, 0, 1, 1, 3]);
    } finally {
      setLoading(false);
    }
  };

  const submitReview = async () => {
    try {
      await api.post(`/products/${productId}/reviews`, newReview);
      setOpenDialog(false);
      setNewReview({ rating: 0, comment: '', name: '', email: '' });
      fetchReviews();
    } catch (error) {
      console.error('Failed to submit review:', error);
    }
  };

  const markHelpful = async (reviewId, helpful) => {
    try {
      await api.post(`/reviews/${reviewId}/helpful`, { helpful });
      fetchReviews();
    } catch (error) {
      console.error('Failed to mark helpful:', error);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const totalReviews = reviews.length;

  return (
    <Box sx={{ mt: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={700} sx={{ color: '#2d3748' }}>
          Customer Reviews
        </Typography>
        <Button
          variant="contained"
          onClick={() => setOpenDialog(true)}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600
          }}
        >
          Write Review
        </Button>
      </Box>

      {/* Rating Summary */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: 'rgba(102, 126, 234, 0.05)' }}>
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'center', mb: 3 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h2" fontWeight={800} sx={{ color: '#667eea' }}>
              {averageRating.toFixed(1)}
            </Typography>
            <Rating value={averageRating} readOnly precision={0.1} size="large" />
            <Typography variant="body2" color="text.secondary">
              {totalReviews} review{totalReviews !== 1 ? 's' : ''}
            </Typography>
          </Box>
          
          <Box sx={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map((star) => (
              <RatingBar key={star}>
                <Typography variant="body2" sx={{ minWidth: 20 }}>
                  {star}
                </Typography>
                <Star sx={{ fontSize: 16, color: '#fbbf24' }} />
                <LinearProgress
                  variant="determinate"
                  value={(ratingDistribution[star - 1] / totalReviews) * 100}
                  sx={{
                    flex: 1,
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'rgba(0,0,0,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#fbbf24',
                      borderRadius: 4,
                    }
                  }}
                />
                <Typography variant="body2" sx={{ minWidth: 30, textAlign: 'right' }}>
                  {ratingDistribution[star - 1]}
                </Typography>
              </RatingBar>
            ))}
          </Box>
        </Box>
      </Paper>

      {/* Filters */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <Button
          startIcon={<Sort />}
          variant="outlined"
          size="small"
          onClick={() => setSortBy(sortBy === 'newest' ? 'oldest' : 'newest')}
        >
          {sortBy === 'newest' ? 'Newest First' : 'Oldest First'}
        </Button>
        <Button
          startIcon={<FilterList />}
          variant="outlined"
          size="small"
          onClick={() => setFilterRating(filterRating === 0 ? 5 : 0)}
        >
          {filterRating === 0 ? 'All Ratings' : `${filterRating} Stars`}
        </Button>
      </Box>

      {/* Reviews List */}
      {loading ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography>Loading reviews...</Typography>
        </Box>
      ) : reviews.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Typography variant="h6" color="text.secondary">
            No reviews yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Be the first to review this product!
          </Typography>
        </Box>
      ) : (
        reviews.map((review) => (
          <ReviewCard key={review._id}>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <Avatar sx={{ bgcolor: '#667eea' }}>
                {review.name.charAt(0)}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {review.name}
                  </Typography>
                  {review.verified && (
                    <Chip
                      icon={<VerifiedUser />}
                      label="Verified Purchase"
                      size="small"
                      sx={{ height: 20, fontSize: '0.7rem', color: '#059669', bgcolor: 'rgba(34, 197, 94, 0.1)' }}
                    />
                  )}
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                    {formatDate(review.createdAt)}
                  </Typography>
                </Box>
                <Rating value={review.rating} readOnly size="small" sx={{ mb: 1 }} />
                <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.6 }}>
                  {review.comment}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    size="small"
                    startIcon={<ThumbUp />}
                    onClick={() => markHelpful(review._id, true)}
                    sx={{ textTransform: 'none', color: '#64748b' }}
                  >
                    Helpful ({review.helpful})
                  </Button>
                  <Button
                    size="small"
                    startIcon={<ThumbDown />}
                    onClick={() => markHelpful(review._id, false)}
                    sx={{ textTransform: 'none', color: '#64748b' }}
                  >
                    Not Helpful ({review.notHelpful})
                  </Button>
                </Box>
              </Box>
            </Box>
          </ReviewCard>
        ))
      )}

      {/* Write Review Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Write a Review for {productName}
          <IconButton onClick={() => setOpenDialog(false)}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Overall Rating *
            </Typography>
            <Rating
              value={newReview.rating}
              onChange={(_, value) => setNewReview({ ...newReview, rating: value })}
              size="large"
            />
          </Box>
          <TextField
            fullWidth
            label="Your Name"
            value={newReview.name}
            onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
            sx={{ mb: 2 }}
            required
          />
          <TextField
            fullWidth
            label="Email (optional)"
            type="email"
            value={newReview.email}
            onChange={(e) => setNewReview({ ...newReview, email: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Your Review"
            multiline
            rows={4}
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            placeholder="Share your experience with this product..."
            required
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenDialog(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={submitReview}
            disabled={!newReview.rating || !newReview.name || !newReview.comment}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              textTransform: 'none'
            }}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductReviews;