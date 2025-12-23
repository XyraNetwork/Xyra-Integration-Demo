# Balance Tracker

A real-time cryptocurrency balance tracking application built with React, TypeScript, and Vite. This application connects to a socket service to stream live balance updates for a given wallet address across multiple chains and networks.

## Features

-   **Multi-Chain Support**: Track balances on Aptos, Algorand, Stellar, and Solana.
-   **Network Selection**: Support for both Mainnet and Testnet.
-   **Real-time Updates**: Live balance streaming via Socket.io.
-   **Secure Authentication**: Uses HMAC SHA256 signing for secure socket connection.
-   **Modern UI**: Responsive and visually appealing interface built with Tailwind CSS and Framer Motion.

## Tech Stack

-   **Frontend**: React 19, TypeScript
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS
-   **Animations**: Framer Motion
-   **State/Connection**: Socket.io Client
-   **Cryptography**: Crypto-JS (for local signing)
-   **Icons**: Lucide React

## Getting Started

### Prerequisites

-   Node.js (v18 or higher recommended)
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd balance-tracker
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Configure Environment Variables:
    -   Copy the example environment file:
        ```bash
        cp .env.example .env
        ```
    -   Update `.env` with your specific configuration (if you have your own API keys, otherwise the defaults in the code might serve as placeholders or you can use the ones provided in the example for the Xyra test endpoint).

    Required variables:
    -   `VITE_API_URL`: Base URL for the API.
    -   `VITE_API_KEY`: Your API Key for signing.
    -   `VITE_INTEGRATION_ID`: Your Integration ID.

### Running the App

Start the development server:

```bash
npm run dev
```

The application will be available at standard Vite port (usually `http://localhost:5173`).

### Building for Production

To create a production build:

```bash
npm run build
```

This will generate the static assets in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── ConnectForm.tsx     # Form for address/chain input
│   └── BalanceDashboard.tsx # Displays live balance data
├── services/            # Business logic and external services
│   ├── api.ts              # Rest API interactions (Nonce fetching)
│   ├── signer.ts           # HMAC signing logic
│   └── socket.ts           # Socket.io connection management
├── App.tsx              # Main application controller
└── main.tsx             # Entry point
```

## How It Works

1.  **User Input**: The user enters a wallet address and selects a chain/network in the `ConnectForm`.
2.  **Nonce Generation**: The app calls the API (`getNonce`) to retrieve a unique nonce for the session.
3.  **Signing**: This nonce is signed locally (`signNonce`) using the stored API Key and HMAC SHA256 algorithm.
4.  **Connection**: A secure socket connection is established (`socketService.connect`) using the signed nonce, address, and chain details.
5.  **Streaming**: The dashboard listens for `balance` events and updates the UI in real-time as data is pushed from the server.
