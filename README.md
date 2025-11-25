# Victoria University of Africa - Course Enrollment Platform

A modern, responsive React + TypeScript frontend for Victoria University of Africa's online course enrollment system. Features flexible payment options (Stripe and M-Pesa) with a clean, professional UI.

## Features

- 🎓 Course browsing and detailed course information
- 💳 Dual payment options (Stripe & M-Pesa)
- 📱 Fully responsive mobile-first design
- ♿ Accessible UI components
- 🎨 Modern design with Tailwind CSS
- 🔄 Real-time payment status updates
- 📧 Email capture for enrollment confirmation
- 🎭 Mock mode for development without backend

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Router** for navigation
- **TanStack Query** for data fetching and caching
- **Sonner** for toast notifications

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <project-name>

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

### Configuration

Edit `.env` to configure your setup:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:4000
VITE_USE_MOCK_DATA=true

# Stripe (optional)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here

# Currency
VITE_DEFAULT_CURRENCY=KES

# Polling Configuration
VITE_MPESA_POLL_INTERVAL=5000
VITE_MPESA_POLL_TIMEOUT=90000
```

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── checkout/       # Payment and checkout components
│   ├── course/         # Course-related components
│   ├── layout/         # Header, Footer
│   └── ui/             # shadcn/ui components
├── config/             # Configuration files
├── mocks/              # Mock data for development
├── pages/              # Route pages
├── services/           # API service layer
├── types/              # TypeScript type definitions
├── App.tsx             # Main app component
└── main.tsx            # App entry point
```

## Mock Mode

By default, the app runs in mock mode for easy development without a backend:

1. Set `VITE_USE_MOCK_DATA=true` in your `.env`
2. Mock courses are loaded from `src/mocks/courses.json`
3. API calls are simulated with realistic delays and responses

To connect to a real backend:

1. Set `VITE_USE_MOCK_DATA=false`
2. Update `VITE_API_BASE_URL` to your backend URL
3. Ensure your backend implements the required endpoints (see API section)

## API Integration

### Required Backend Endpoints

#### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/:courseId` - Get course details

#### Stripe Payments
- `POST /api/payments/stripe/create-payment-intent`
  - Body: `{ courseId, amount, currency }`
  - Response: `{ clientSecret, paymentIntentId }`
- `POST /api/payments/stripe/confirm`
  - Body: `{ paymentIntentId, paymentMethodData }`
  - Response: `{ status, paymentIntentId, receipt? }`

#### M-Pesa Payments
- `POST /api/payments/mpesa/initiate`
  - Body: `{ courseId, phone, amount, currency }`
  - Response: `{ transactionId, pollToken, message }`
- `GET /api/payments/mpesa/status?pollToken=<token>`
  - Response: `{ status, transactionId?, paidAmount?, receipt?, reason?, timestamp? }`

#### Enrollment
- `POST /api/enroll`
  - Body: `{ courseId, payment: { method, paymentIntentId?, transactionId?, receipt?, amount }, email }`
  - Response: `{ enrollmentId, message }`

## Payment Flow

### Stripe Flow
1. User selects course and Stripe payment method
2. Frontend calls `create-payment-intent` endpoint
3. Shows card input form (placeholder in this version)
4. Calls `confirm` endpoint with payment details
5. Displays payment status (pending/success/failed)
6. On success, captures email and calls enrollment endpoint

### M-Pesa Flow
1. User selects course and M-Pesa payment method
2. Frontend collects phone number
3. Calls `initiate` endpoint
4. Shows "Check your phone" message
5. Polls `status` endpoint every 5 seconds (configurable)
6. Updates UI based on payment status
7. On success, captures email and calls enrollment endpoint

## Customization

### Styling

The design system is defined in:
- `src/index.css` - CSS variables for colors, shadows, transitions
- `tailwind.config.ts` - Tailwind theme extensions

Colors use HSL format for easy theming. Modify the design system variables to match your brand.

### Adding Courses

Edit `src/mocks/courses.json` to add or modify courses in mock mode. Ensure each course follows the `Course` type definition in `src/types/index.ts`.

## Deployment

```bash
# Build for production
npm run build

# Deploy the `dist` folder to your hosting service
```

The build is optimized and minified. Ensure environment variables are properly set in your hosting environment.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- Semantic HTML
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatible
- Focus indicators

## Security

- No payment secrets stored client-side
- All payment processing handled by backend
- Input validation on forms
- HTTPS recommended for production

## License

All rights reserved - Victoria University of Africa

## Support

For questions or issues, contact: support@vua.ac.ke
# VIctoria-main
# VIctoria-main
