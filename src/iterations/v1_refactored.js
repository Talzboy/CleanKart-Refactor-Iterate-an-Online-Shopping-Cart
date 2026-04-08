/*
  Iteration 1
  Refactorings applied:
  - Better naming
  - Extracted methods
  - Removed duplication in calculations
  - Introduced cohesive classes
*/

class Product {
  constructor(name, price, category, stock, categoryDiscountRate = 0) {
    this.name = name;
    this.price = price;
    this.category = category;
    this.stock = stock;
    this.categoryDiscountRate = categoryDiscountRate;
  }
}

class CartItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }

  baseAmount() {
    return this.product.price * this.quantity;
  }

  amountAfterCategoryDiscount() {
    const base = this.baseAmount();
    return base - base * this.product.categoryDiscountRate;
  }
}

class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addProduct(product, quantity) {
    if (product.stock < quantity) {
      throw new Error(`Insufficient stock for ${product.name}`);
    }

    this.items.push(new CartItem(product, quantity));
    product.stock -= quantity;
  }

  calculateSubtotal() {
    return this.items.reduce((sum, item) => sum + item.amountAfterCategoryDiscount(), 0);
  }

  applyCustomerDiscount(subtotal, isPremiumCustomer) {
    return isPremiumCustomer ? subtotal * 0.9 : subtotal;
  }

  applyCouponDiscount(subtotal, couponCode) {
    if (couponCode === 'SAVE10') {
      return Math.max(subtotal - 10, 0);
    }
    return subtotal;
  }

  applyOrderLevelDiscount(subtotal) {
    return subtotal > 500 ? subtotal - 20 : subtotal;
  }

  calculateTax(subtotal) {
    const taxRate = subtotal > 100 ? 0.08 : 0.03;
    return subtotal * taxRate;
  }

  checkout({ isPremiumCustomer = false, couponCode = '' } = {}) {
    let subtotal = this.calculateSubtotal();
    subtotal = this.applyCustomerDiscount(subtotal, isPremiumCustomer);
    subtotal = this.applyCouponDiscount(subtotal, couponCode);
    subtotal = this.applyOrderLevelDiscount(subtotal);

    const tax = this.calculateTax(subtotal);
    return subtotal + tax;
  }
}

function runRefactoredDemo() {
  console.log('Iteration 1: Refactored Structure');

  const laptop = new Product('Laptop', 1200, 'Electronics', 5, 0.1);
  const book = new Product('Book', 30, 'Education', 20, 0.05);
  const headphones = new Product('Headphones', 200, 'Electronics', 10, 0.15);

  const cart = new ShoppingCart();
  cart.addProduct(laptop, 1);
  cart.addProduct(book, 2);
  cart.addProduct(headphones, 1);

  const total = cart.checkout({ isPremiumCustomer: true, couponCode: 'SAVE10' });
  console.log('final total =', total.toFixed(2));
}

module.exports = { runRefactoredDemo };
