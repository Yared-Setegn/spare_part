# 🔄 Payment Integration Flow Diagram

## 📊 Complete Payment Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         CUSTOMER JOURNEY                         │
└─────────────────────────────────────────────────────────────────┘

1. Browse Products
   │
   ├─→ Add to Cart
   │
   ├─→ Click "Order Now"
   │
   ├─→ Fill Shipping Info
   │   ├─ Name
   │   ├─ Email
   │   ├─ Phone
   │   └─ Address
   │
   ├─→ Select Payment Method
   │   ├─ 📱 TeleBirr
   │   ├─ 🏦 CBE Birr
   │   ├─ 💰 Amole
   │   ├─ 📲 M-Pesa
   │   ├─ 💵 HelloCash
   │   ├─ 📞 eBirr
   │   ├─ 🏛️ Bank Transfer
   │   └─ 💵 Cash on Delivery
   │
   ├─→ Place Order
   │   │
   │   └─→ POST /api/orders
   │       ├─ Create order in database
   │       ├─ Status: "pending"
   │       └─ Return order ID
   │
   └─→ Payment Processing
       │
       ├─→ [If Cash on Delivery]
       │   └─→ Skip to Order Confirmation ✅
       │
       └─→ [If Digital Payment]
           │
           ├─→ Payment Dialog Opens
           │   │
           │   ├─→ Step 1: Enter Payment Details
           │   │   ├─ Transaction ID
           │   │   ├─ Reference Number
           │   │   └─ Payment Phone
           │   │
           │   ├─→ Step 2: Confirm Details
           │   │   └─ Review all information
           │   │
           │   └─→ Step 3: Verification
           │       │
           │       ├─→ POST /api/payments/initiate
           │       │   ├─ Update order with payment details
           │       │   ├─ Status: "processing"
           │       │   └─ Start verification
           │       │
           │       ├─→ Automatic Verification Loop
           │       │   ├─ Poll every 3 seconds
           │       │   ├─ GET /api/payments/verify/:orderId
           │       │   ├─ Check verification status
           │       │   └─ Max 10 attempts (30 seconds)
           │       │
           │       └─→ Verification Result
           │           │
           │           ├─→ [Success] ✅
           │           │   ├─ Status: "completed"
           │           │   ├─ Verification: "verified"
           │           │   └─ Show success message
           │           │
           │           └─→ [Pending/Failed] ⏳
           │               ├─ Status: "processing"
           │               ├─ Verification: "pending"
           │               └─ Await manual verification
           │
           └─→ Order Confirmation ✅
               ├─ Display order number
               ├─ Send confirmation email
               └─ Clear cart

```

## 🔐 Backend Payment Processing

```
┌─────────────────────────────────────────────────────────────────┐
│                      PAYMENT SERVICE FLOW                        │
└─────────────────────────────────────────────────────────────────┘

POST /api/payments/initiate
│
├─→ Validate Request
│   ├─ Check order exists
│   ├─ Validate payment method
│   └─ Validate payment details
│
├─→ Update Order
│   ├─ Add payment details
│   │   ├─ transactionId
│   │   ├─ referenceNumber
│   │   ├─ paymentPhone
│   │   └─ paymentDate
│   ├─ Set paymentStatus: "processing"
│   └─ Set verificationStatus: "pending"
│
├─→ Process Payment by Method
│   │
│   ├─→ [TeleBirr]
│   │   ├─ Verify with TeleBirr API
│   │   ├─ Check transaction ID
│   │   └─ Verify amount
│   │
│   ├─→ [CBE Birr]
│   │   ├─ Verify with CBE API
│   │   ├─ Check reference number
│   │   └─ Verify amount
│   │
│   ├─→ [Amole]
│   │   ├─ Verify with Amole API
│   │   ├─ Check transaction ID
│   │   └─ Verify amount
│   │
│   ├─→ [M-Pesa]
│   │   ├─ Verify with M-Pesa API
│   │   ├─ Check transaction ID
│   │   └─ Verify amount
│   │
│   ├─→ [HelloCash]
│   │   ├─ Verify with HelloCash API
│   │   ├─ Check transaction ID
│   │   └─ Verify amount
│   │
│   ├─→ [eBirr]
│   │   ├─ Verify with eBirr API
│   │   ├─ Check transaction ID
│   │   └─ Verify amount
│   │
│   ├─→ [Bank Transfer]
│   │   ├─ Store reference number
│   │   ├─ Status: "processing"
│   │   └─ Await manual verification
│   │
│   └─→ [Cash on Delivery]
│       ├─ Status: "pending"
│       └─ No verification needed
│
└─→ Return Result
    ├─ Payment status
    ├─ Verification status
    └─ Next steps

```

## 👨‍💼 Admin Verification Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                      ADMIN VERIFICATION                          │
└─────────────────────────────────────────────────────────────────┘

Admin Dashboard
│
├─→ View Orders List
│   ├─ Filter by payment status
│   ├─ See pending payments
│   └─ Click order to view details
│
├─→ Order Details Page
│   │
│   ├─→ Payment Information Panel
│   │   ├─ Payment method
│   │   ├─ Payment status
│   │   ├─ Verification status
│   │   ├─ Transaction details
│   │   └─ Amount
│   │
│   └─→ Verification Actions
│       │
│       ├─→ [Verify Payment]
│       │   ├─ Review payment details
│       │   ├─ Confirm verification
│       │   ├─ POST /api/payments/manual-verify/:orderId
│       │   │   ├─ verified: true
│       │   │   ├─ Update paymentStatus: "completed"
│       │   │   └─ Update verificationStatus: "verified"
│       │   └─ Show success message ✅
│       │
│       └─→ [Reject Payment]
│           ├─ Confirm rejection
│           ├─ POST /api/payments/manual-verify/:orderId
│           │   ├─ verified: false
│           │   ├─ Update paymentStatus: "failed"
│           │   └─ Update verificationStatus: "failed"
│           └─ Show rejection message ❌

```

## 🗄️ Database State Changes

```
┌─────────────────────────────────────────────────────────────────┐
│                      ORDER STATE MACHINE                         │
└─────────────────────────────────────────────────────────────────┘

Order Created
│
├─ paymentMethod: "telebirr"
├─ paymentStatus: "pending"
└─ paymentDetails: null
│
├─→ Payment Initiated
│   │
│   ├─ paymentStatus: "processing"
│   └─ paymentDetails:
│       ├─ transactionId: "TEST123456"
│       ├─ paymentPhone: "0911223344"
│       ├─ paymentDate: Date
│       └─ verificationStatus: "pending"
│
├─→ Verification In Progress
│   │
│   ├─ paymentStatus: "processing"
│   └─ verificationStatus: "pending"
│
└─→ Final State
    │
    ├─→ [Success] ✅
    │   ├─ paymentStatus: "completed"
    │   └─ verificationStatus: "verified"
    │
    └─→ [Failed] ❌
        ├─ paymentStatus: "failed"
        └─ verificationStatus: "failed"

```

## 🔄 Real-time Verification Polling

```
┌─────────────────────────────────────────────────────────────────┐
│                    VERIFICATION POLLING                          │
└─────────────────────────────────────────────────────────────────┘

Payment Initiated
│
└─→ Start Polling Loop
    │
    ├─→ Attempt 1 (0s)
    │   ├─ GET /api/payments/verify/:orderId
    │   ├─ Status: "pending"
    │   └─ Wait 3 seconds
    │
    ├─→ Attempt 2 (3s)
    │   ├─ GET /api/payments/verify/:orderId
    │   ├─ Status: "verified" ✅
    │   └─ Stop polling
    │
    └─→ [If not verified after 10 attempts]
        ├─ Stop polling (30s timeout)
        └─ Show "Verification pending" message

```

## 📱 UI Component Hierarchy

```
┌─────────────────────────────────────────────────────────────────┐
│                      COMPONENT STRUCTURE                         │
└─────────────────────────────────────────────────────────────────┘

UltimateOrderPage
│
├─→ Step 1: Review Order
│   └─ Cart items with quantities
│
├─→ Step 2: Shipping Info
│   └─ Customer details form
│
├─→ Step 3: Payment Method
│   ├─ Payment method cards (8 options)
│   └─ Payment instructions
│
├─→ Step 4: Confirmation
│   └─ Order success message
│
└─→ PaymentDialog (Modal)
    │
    ├─→ Step 1: Enter Details
    │   ├─ Payment method info
    │   ├─ Transaction ID field
    │   ├─ Reference number field
    │   └─ Payment phone field
    │
    ├─→ Step 2: Confirm
    │   └─ Review all details
    │
    └─→ Step 3: Verification
        ├─ Loading spinner
        ├─ Verification progress
        └─ Success/failure message

```

## 🎯 API Endpoints Summary

```
┌─────────────────────────────────────────────────────────────────┐
│                         API ROUTES                               │
└─────────────────────────────────────────────────────────────────┘

Orders:
├─ POST   /api/orders              → Create order
├─ GET    /api/orders              → Get all orders (admin)
├─ GET    /api/orders/:id          → Get order details (admin)
├─ PUT    /api/orders/:id          → Update order (admin)
└─ DELETE /api/orders/:id          → Delete order (admin)

Payments:
├─ POST   /api/payments/initiate   → Start payment
├─ GET    /api/payments/verify/:id → Check payment status
├─ GET    /api/payments/methods    → Get payment methods
└─ POST   /api/payments/manual-verify/:id → Admin verify (admin)

```

## ⚡ Performance Considerations

```
┌─────────────────────────────────────────────────────────────────┐
│                      OPTIMIZATION                                │
└─────────────────────────────────────────────────────────────────┘

Polling Strategy:
├─ Interval: 3 seconds
├─ Max attempts: 10
├─ Total time: 30 seconds
└─ Auto-stop on success

Database Queries:
├─ Indexed fields: paymentStatus, verificationStatus
├─ Efficient updates: Only modified fields
└─ Minimal data transfer

Caching:
├─ Payment methods cached
├─ Order details cached
└─ Reduced API calls

```

---

**Legend:**
- ✅ Success state
- ❌ Failed state
- ⏳ Pending/Processing state
- 📱 Mobile payment
- 🏦 Bank payment
- 💰 Wallet payment
- 👨‍💼 Admin action
