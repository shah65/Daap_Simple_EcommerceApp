 # 🛒 BlockShop - Decentralized E-Commerce DApp

## 📋 Overview

BlockShop is a decentralized e-commerce platform built on Ethereum that demonstrates Web3 interactions, smart contract development, and real-time UI updates. Users can browse products, connect their wallet, and purchase items using ETH.

## 🚀 Features

- **Decentralized Shopping**: Buy products directly on the blockchain
- **MetaMask Integration**: Seamless wallet connection
- **Real-Time Updates**: Live product inventory tracking
- **Transaction Feedback**: Toast notifications for all actions
- **Smart Contract Management**: Product creation, inventory tracking, and purchase processing

## 🛠️ Technology Stack

### Smart Contract
- **Solidity** ^0.8.20
- **Hardhat** ^2.22.0
- **Ethers.js** ^6.10.0

### Frontend
- **React** ^18.2.0
- **Vite** ^5.0.0
- **Tailwind CSS** ^4.3.1
- **React Hot Toast** ^2.4.1

### DevOps
- **Docker** - Containerization
- **Git** - Version Control

## 📁 Project Structure
BlockShop/
├── contracts/
│ └── BlockShop.sol # Main smart contract
├── scripts/
│ ├── deploy.cjs # Deployment script
│ └── deploy.js # ES module deployment
├── test/
│ └── BlockShop.test.js # Contract tests
├── frontEnd/
│ ├── src/
│ │ ├── App.jsx # Main application
│ │ ├── components/
│ │ │ ├── ProductCard.jsx
│ │ │ └── ProductList.jsx
│ │ └── styles/
│ ├── public/
│ ├── package.json
│ └── vite.config.js
├── hardhat.config.cjs # Hardhat configuration
├── package.json
├── Dockerfile # Docker configuration
├── docker-compose.yml # Docker Compose setup
└── README.md