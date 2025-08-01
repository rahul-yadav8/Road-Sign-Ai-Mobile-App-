# Road-sign-ai-frontend--mobile-application-

Road Sign AI helps you instantly identify and understand road signs. Just snap a picture, and our smart AI provides quick, easy-to-read explanations. Perfect for new drivers, travelers, or anyone curious about traffic signs. Stay safe and informed with Road Sign AI!

A blazing fast and secure React frontend built with:

⚡ Vite
🟦 TypeScript
🎨 Tailwind CSS
🌈 Chakra UI
🧠 Zustand (with encrypted token auth)
🔐 CryptoJS

🚀 Getting Started

1. git clone https://github.com/your-username/sor.git
   cd sor

2. Install Dependencies
    npm install

3. Start Development Server

    npm run dev
    The app will be available at http://localhost:5173

🔐 Auth Handling
    Authentication tokens are encrypted using AES before being stored

    Zustand persists encrypted tokens securely in localStorage or sessionStorage

    Tokens are decrypted only when required for secure API communication

    Protected routes are dynamically guarded based on Zustand auth state

