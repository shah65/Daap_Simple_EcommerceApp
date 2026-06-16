require("@nomicfoundation/hardhat-toolbox");

// hardhat.config.js
const config = {
  solidity: "0.8.20",
  networks: {
    hardhat: {},
    localhost: {
      url: "http://127.0.0.1:8545",
    },
  },
};

module.exports = config;