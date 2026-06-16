// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract BlockShop {
    struct Product {
        uint256 id;
        string name;
        uint256 price;
        uint256 stock;
        uint256 sold;
    }

    mapping(uint256 => Product) public products;
    uint256 public productCount;

    event ProductAdded(uint256 indexed id, string name, uint256 price, uint256 stock);
    event OrderPlaced(address indexed buyer, uint256 indexed productId, uint256 quantity, uint256 totalPrice);

    constructor() {
        // Add initial product
        productCount = 1;
        products[1] = Product({
            id: 1,
            name: "BlockShop T-Shirt",
            price: 0.01 ether,
            stock: 10,
            sold: 0
        });
    }

    // Add new product (owner only)
    function addProduct(string memory _name, uint256 _price, uint256 _stock) external {
        productCount++;
        uint256 newId = productCount;
        products[newId] = Product({
            id: newId,
            name: _name,
            price: _price,
            stock: _stock,
            sold: 0
        });
        emit ProductAdded(newId, _name, _price, _stock);
    }

    // Place order
    function placeOrder(uint256 productId) external payable {
        Product storage product = products[productId];
        require(product.stock > 0, "Out of stock");
        require(msg.value == product.price, "Incorrect price");

        product.stock -= 1;
        product.sold += 1;

        emit OrderPlaced(msg.sender, productId, 1, msg.value);
    }

    // Get product details
    function getProduct(uint256 productId) external view returns (
        uint256 id,
        string memory name,
        uint256 price,
        uint256 stock,
        uint256 sold
    ) {
        Product memory p = products[productId];
        return (p.id, p.name, p.price, p.stock, p.sold);
    }

    // Get all products
    function getAllProducts() external view returns (Product[] memory) {
        Product[] memory allProducts = new Product[](productCount);
        for (uint256 i = 1; i <= productCount; i++) {
            allProducts[i - 1] = products[i];
        }
        return allProducts;
    }
}