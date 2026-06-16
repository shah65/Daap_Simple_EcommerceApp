const hre = require("hardhat");

async function main() {
  console.log("Deploying BlockShop contract...");

  const BlockShop = await hre.ethers.getContractFactory("BlockShop");
  const shop = await BlockShop.deploy();
  await shop.waitForDeployment();

  const address = await shop.getAddress();
  console.log("✅ BlockShop deployed to:", address);

  // Get initial product
  const product = await shop.getProduct(1);
  console.log("📦 Initial product:");
  console.log(`   Name: ${product[1]}`);
  console.log(`   Price: ${hre.ethers.formatEther(product[2])} ETH`);
  console.log(`   Stock: ${product[3]}`);

  // Add more products
  console.log("\n📦 Adding more products...");
  await shop.addProduct("Hoodie", hre.ethers.parseEther("0.02"), 15);
  await shop.addProduct("Cap", hre.ethers.parseEther("0.005"), 25);

  const allProducts = await shop.getAllProducts();
  console.log(`✅ Total products: ${allProducts.length}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });