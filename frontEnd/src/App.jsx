import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { Toaster, toast } from 'react-hot-toast';
import ProductList from './components/ProductList';
import BlockShopArtifact from '../../artifacts/contracts/BlockShop.sol/BlockShop.json';

// ✅ CORRECT CONTRACT ADDRESS FROM YOUR DEPLOYMENT
const CONTRACT_ADDRESS = '0x5FbDB2315678afecb367f032d93F642f64180aa3';

function App() {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = async () => {
    if (!window.ethereum) {
      toast.error('Please install MetaMask!');
      return;
    }
    setIsConnecting(true);
    try {
      console.log("Connecting to MetaMask...");
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      console.log("Connected account:", address);
      setAccount(address);

      console.log("Creating contract instance at:", CONTRACT_ADDRESS);

      const contractInstance = new ethers.Contract(
        CONTRACT_ADDRESS,
        BlockShopArtifact.abi,
        signer
      );

      // Test the connection
      try {
        const count = await contractInstance.productCount();
        console.log("Product count:", count.toString());
        toast.success(`Contract connected! ${count} products available`);
      } catch (err) {
        console.error("Failed to call contract:", err);
        toast.error("Contract not found at this address!");
        return;
      }

      setContract(contractInstance);
      toast.success('Wallet connected!');

      // Load products
      await loadProductsWithContract(contractInstance);
    } catch (error) {
      console.error('Connection error:', error);
      toast.error('Failed to connect wallet: ' + error.message);
    } finally {
      setIsConnecting(false);
    }
  };

  const loadProductsWithContract = async (contractInstance) => {
    if (!contractInstance) {
      console.log("No contract instance");
      return;
    }

    setLoading(true);
    try {
      console.log("Calling getAllProducts...");
      const data = await contractInstance.getAllProducts();
      console.log("Raw data:", data);

      if (!data || data.length === 0) {
        console.log("No products found");
        setProducts([]);
        return;
      }

      const formattedProducts = data.map((p) => ({
        id: Number(p[0]),
        name: p[1],
        price: p[2],
        stock: Number(p[3]),
        sold: Number(p[4]),
      }));
      console.log("Formatted products:", formattedProducts);
      setProducts(formattedProducts);
      toast.success(`Loaded ${formattedProducts.length} products`);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Failed to load products: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadProducts = async () => {
    if (!contract) {
      console.log("No contract available");
      return;
    }
    await loadProductsWithContract(contract);
  };

  useEffect(() => {
    if (contract) {
      loadProducts();
    }
  }, [contract]);

  const handleBuy = async (productId, price) => {
    if (!contract || !account) {
      toast.error('Please connect your wallet first');
      return;
    }

    const toastId = toast.loading('Processing transaction...');
    try {
      console.log(`Buying product ${productId} for ${ethers.formatEther(price)} ETH`);
      const tx = await contract.placeOrder(productId, {
        value: price,
      });
      await tx.wait();
      toast.success('Purchase successful! 🎉', { id: toastId });
      await loadProducts();
    } catch (error) {
      console.error('Transaction failed:', error);
      toast.error(error.message || 'Transaction failed', { id: toastId });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <Toaster position="top-right" />
      <header className="sticky top-0 z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            🛒 BlockShop
          </h1>
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${account
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-blue-600 hover:bg-blue-700'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isConnecting
              ? 'Connecting...'
              : account
                ? `${account.slice(0, 6)}...${account.slice(-4)}`
                : 'Connect Wallet'}
          </button>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        {!account && (
          <div className="text-center py-20">
            <h2 className="text-4xl font-bold mb-4">Welcome to BlockShop</h2>
            <p className="text-gray-400 mb-6">Connect your wallet to start shopping</p>
            <button
              onClick={connectWallet}
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-semibold transition"
            >
              Connect Wallet
            </button>
          </div>
        )}
        {account && (
          <>
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Available Products</h2>
              <button
                onClick={loadProducts}
                className="text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition"
              >
                🔄 Refresh
              </button>
            </div>
            <ProductList
              products={products}
              loading={loading}
              onBuy={handleBuy}
              account={account}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;