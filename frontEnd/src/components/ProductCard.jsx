import { useState } from 'react';
import { ethers } from 'ethers';
import { toast } from 'react-hot-toast';

export default function ProductCard({ product, onBuy, account }) {
  const [isBuying, setIsBuying] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const price = ethers.formatEther(product.price);
  const isOutOfStock = product.stock === 0;

  const handleBuy = async () => {
    if (!account) {
      toast.error('Please connect your wallet');
      return;
    }
    if (isOutOfStock) {
      toast.error('Product is out of stock');
      return;
    }

    setIsBuying(true);
    try {
      await onBuy(product.id, product.price);
    } catch (error) {
      // Error already handled in parent
      console.error('Error in handleBuy:', error);
    } finally {
      setIsBuying(false);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all hover:scale-[1.02] duration-300">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-white">{product.name}</h3>
        <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-3 py-1 rounded-full text-sm font-bold">
          {price} ETH
        </span>
      </div>

      <div className="space-y-2 text-gray-300 mb-4">
        <div className="flex justify-between">
          <span>📦 Stock:</span>
          <span className={isOutOfStock ? 'text-red-400 font-bold' : 'text-green-400'}>
            {product.stock}
          </span>
        </div>
        <div className="flex justify-between">
          <span>🛒 Sold:</span>
          <span>{product.sold}</span>
        </div>
      </div>

      <button
        onClick={handleBuy}
        disabled={isBuying || isOutOfStock || !account}
        className={`
          w-full py-3 rounded-xl font-semibold transition-all
          ${isBuying || isOutOfStock || !account
            ? 'bg-gray-600 cursor-not-allowed opacity-50'
            : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 hover:shadow-lg'
          }
        `}
      >
        {!account
          ? 'Connect Wallet'
          : isBuying
            ? '⏳ Processing...'
            : isOutOfStock
              ? 'Out of Stock'
              : '🛒 Buy Now'}
      </button>

      {product.sold > 0 && (
        <div className="mt-3 text-xs text-gray-400 text-center">
          {product.sold} item{product.sold > 1 ? 's' : ''} sold
        </div>
      )}
    </div>
  );
}