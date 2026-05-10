# Payment Gateway Frontend Application

A robust frontend implementation for a Payment Gateway interface built using Next.js 15, React 19, Tailwind CSS, and Zustand. 

## ✨ Features

- **Real-time Card Validation**: Luhn algorithm validation for card numbers, expiry check, and CVV length/type formatting.
- **Dynamic Card Preview**: Visual card representation that updates in real-time as you type.
- **Simulated API Interaction**: End-to-end payment cycle handling success, failures, and network timeouts.
- **Local Timeout Strategy**: Custom frontend 6-second request cancellation strategy if API doesn't respond.
- **Retry Mechanism**: Allows users to retry failed/timed-out transactions without re-entering data.
- **Persistent Transaction History**: Stores the full history of transactions locally using Zustand persistence middleware.
- **Fully Responsive Design**: Tailored experiences for both desktop and mobile using Tailwind CSS.

## 🚀 Setup Instructions

### Prerequisites
Ensure you have the following installed on your machine:
- **Node.js** (v18.x or higher recommended)
- **npm** or **yarn**

### Getting Started
1. **Clone the repository**:
   ```bash
   git clone https://github.com/Vekariyaparas/payment-gateway.git
   cd payment-gateway
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000) on your browser.

## 🧠 Assumptions Made

1. **Simulation Logic**: The API endpoint contains synthetic latency and randomization (60% Success, 25% Failure, 15% Timeout) to demonstrate all frontend states effectively.
2. **Client-Side Timeout**: A custom 6-second client-side timeout utilizing the `AbortController` API is implemented to handle "hanging" server responses.
3. **Sensitive Data Handling**: In a production environment, CVV and raw PAN should NEVER be sent directly to internal servers unless fully PCI-DSS compliant. In this mock implementation, only the standard payloads (amount, currency, uuid) are realistically processed in the network body for demonstration purposes.
4. **Local Persistence**: Transaction history persists across page reloads via `localStorage`, tied to the client browser session.

## 🛠️ Future Improvements (Given More Time)

1. **Robust Unit and E2E Testing**: Integrate `Vitest`/`Jest` for testing hook/util validation logic and `Cypress`/`Playwright` for the checkout flow steps.
2. **Backend Integration Layer**: Replace the `/api/pay` dummy route with actual Stripe, Braintree, or Razorpay integrations using their respective SDK tokenization methods.
3. **Internationalization (i18n)**: Add `next-intl` to support multiple currencies with proper regional formatting and languages.
4. **Web Accessibility (a11y)**: Conduct fully keyboard-accessible navigation improvements, adding ARIA attributes specifically to error states and live-region alerts for screen readers.
5. **Advanced Fraud Filters**: Implement device fingerprinting or honeypots for enhanced basic fraud protection before calling high-cost payment processors.

---
Made with ❤️ by Paras Vekariya.
