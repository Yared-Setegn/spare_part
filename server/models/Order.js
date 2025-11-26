import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  customerName: { 
    type: String, 
    required: [true, 'Customer name is required'],
    trim: true
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  products: [
    {
      name: { type: String, required: true },
      quantity: { 
        type: Number, 
        required: true,
        min: [1, 'Quantity must be at least 1']
      },
      price: { 
        type: Number, 
        required: true,
        min: [0, 'Price cannot be negative']
      },
      image: { type: String }
    },
  ],
  address: { 
    type: String, 
    required: [true, 'Shipping address is required'],
    trim: true
  },
  date: { 
    type: Date, 
    default: Date.now 
  },
  status: { 
    type: String, 
    default: "Pending",
    enum: ['Pending', 'Shipped', 'Completed', 'Cancelled']
  },
  totalAmount: {
    type: Number,
    default: 0
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  paymentMethod: {
    type: String,
    required: [true, 'Payment method is required'],
    enum: ['telebirr', 'cbebirr', 'amole', 'mpesa', 'hellocash', 'ebirr', 'cash', 'bank']
  },
  paymentStatus: {
    type: String,
    default: 'pending',
    enum: ['pending', 'processing', 'completed', 'failed', 'refunded']
  },
  paymentDetails: {
    transactionId: String,
    referenceNumber: String,
    paymentDate: Date,
    paymentPhone: String,
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'failed'],
      default: 'pending'
    }
  }
}, {
  timestamps: true
});

// Indexes
OrderSchema.index({ email: 1 });
OrderSchema.index({ status: 1 });
OrderSchema.index({ date: -1 });

// Calculate total before saving
OrderSchema.pre('save', function(next) {
  if (this.products && this.products.length > 0) {
    this.totalAmount = this.products.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
  }
  next();
});

export default mongoose.model("Order", OrderSchema);
