const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("BlockShop", function () {
  let shop, owner, buyer;

  beforeEach(async function () {
    [owner, buyer] = await ethers.getSigners();
    const BlockShop = await ethers.getContractFactory("BlockShop");
    shop = await BlockShop.deploy();
    await shop.waitForDeployment();
  });

  it("Should have initial product", async function () {
    const product = await shop.getProduct(1);
    expect(product[0]).to.equal(1);
    expect(product[1]).to.equal("BlockShop T-Shirt");
    expect(product[3]).to.equal(10);
    expect(product[4]).to.equal(0);
  });

  it("Should allow adding products", async function () {
    await shop.addProduct("Test Product", ethers.parseEther("0.01"), 5);
    const allProducts = await shop.getAllProducts();
    expect(allProducts.length).to.equal(2);
  });

  it("Should process an order and update stock", async function () {
    const productId = 1;
    const price = ethers.parseEther("0.01");

    await expect(
      shop.connect(buyer).placeOrder(productId, { value: price })
    )
      .to.emit(shop, "OrderPlaced")
      .withArgs(buyer.address, productId, 1, price);

    const product = await shop.getProduct(productId);
    expect(product[3]).to.equal(9); // stock decreased
    expect(product[4]).to.equal(1); // sold increased
  });

  it("Should reject if out of stock", async function () {
    const productId = 1;
    const price = ethers.parseEther("0.01");

    // Buy 10 times to exhaust stock
    for (let i = 0; i < 10; i++) {
      await shop.connect(buyer).placeOrder(productId, { value: price });
    }

    // 11th purchase should fail
    await expect(
      shop.connect(buyer).placeOrder(productId, { value: price })
    ).to.be.revertedWith("Out of stock");
  });

  it("Should reject if incorrect ETH amount", async function () {
    const productId = 1;
    const wrongPrice = ethers.parseEther("0.02");

    await expect(
      shop.connect(buyer).placeOrder(productId, { value: wrongPrice })
    ).to.be.revertedWith("Incorrect price");
  });
});