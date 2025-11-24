# Consumer Banking UI

A modern, secure, and user-friendly consumer banking web application built with React, TypeScript, and Tailwind CSS.

## Features

- 🔐 **Secure Authentication** - Multi-factor authentication (MFA) support
- 💳 **Account Management** - View all accounts, balances, and transactions
- 💸 **Payments & Transfers** - Internal transfers, domestic transfers (ACH/NEFT/RTGS), bill payments
- 🏦 **Cards & Loans** - Manage debit/credit cards and loan applications
- 🔔 **Notifications** - Real-time alerts and customizable preferences
- 💬 **Support & Chat** - AI-powered chatbot and secure messaging
- 📊 **Dashboard** - Personalized financial insights and analytics
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Charts**: Chart.js with react-chartjs-2

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/consumer-banking-ui.git
cd consumer-banking-ui
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the API base URL in `.env`:
```
VITE_API_BASE_URL=http://localhost:3000/api
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components
├── services/       # API services
├── contexts/       # React contexts
├── layouts/        # Layout components
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
└── types/          # TypeScript type definitions
```

## Security Features

- JWT token-based authentication
- Secure session management
- Role-based access control (RBAC)
- Encrypted data transmission
- PCI-DSS compliance considerations
- Audit logging for sensitive actions

## Contributing

This is a private project. For any questions or issues, please contact the development team.

## License

Proprietary - All rights reserved

## Team

- **UI Development**: Maruti Shanbhag
- **Backend Development**: Tobie Booth
- **Architecture**: Arun

---

🏦 **Secure Banking Powered by Advanced Technology**
