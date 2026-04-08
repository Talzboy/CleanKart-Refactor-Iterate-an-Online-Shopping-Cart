/*
  Iteration 2
  Introduces Strategy pattern for discount calculation.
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

  total() {
    return this.product.price * this.quantity;
  }

  totalAfterCategoryDiscount() {
    const base = this.total();
    return base - base * this.product.categoryDiscountRate;
  }
}

class DiscountStrategy {
  apply(amount) {
    return amount;
  }
}

class PremiumCustomerDiscountStrategy extends DiscountStrategy {
  apply(amount) {
    return amount * 0.9;
  }
}

class CouponDiscountStrategy extends DiscountStrategy {
  constructor(code) {
    super();
    this.code = code;
  }

  apply(amount) {
    if (this.code === 'SAVE10') {
      return Math.max(amount - 10, 0);
    }
    return amount;
  }
}

class HighValueOrderDiscountStrategy extends DiscountStrategy {
  apply(amount) {
    return amount > 500 ? amount - 20 : amount;
  }
}

class CompositeDiscountStrategy extends DiscountStrategy {
  constructor(strategies = []) {
    super();
    this.strategies = strategies;
  }

  apply(amount) {
    return this.strategies.reduce((current, strategy) => strategy.apply(current), amount);
  }
}

class ShoppingCart {
  constructor(discountStrategy = new DiscountStrategy()) {
    this.items = [];
    this.discountStrategy = discountStrategy;
  }

  setDiscountStrategy(discountStrategy) {
    this.discountStrategy = discountStrategy;
  }

  addProduct(product, quantity) {
    if (product.stock < quantity) {
      throw new Error(`Insufficient stock for ${product.name}`);
    }

    this.items.push(new CartItem(product, quantity));
    product.stock -= quantity;
  }

  calculateSubtotal() {
    return this.items.reduce((sum, item) => sum + item.totalAfterCategoryDiscount(), 0);
  }

  calculateTax(amount) {
    const taxRate = amount > 100 ? 0.08 : 0.03;
    return amount * taxRate;
  }

  checkout() {
    const subtotal = this.calculateSubtotal();
    const discounted = this.discountStrategy.apply(subtotal);
    const tax = this.calculateTax(discounted);
    return discounted + tax;
  }
}

function runStrategyDemo() {
  console.log('Iteration 2: Strategy Pattern');

  const laptop = new Product('Laptop', 1200, 'Electronics', 5, 0.1);
  const book = new Product('Book', 30, 'Education', 20, 0.05);
  const headphones = new Product('Headphones', 200, 'Electronics', 10, 0.15);

  const discountFlow = new CompositeDiscountStrategy([
    new PremiumCustomerDiscountStrategy(),
    new CouponDiscountStrategy('SAVE10'),
    new HighValueOrderDiscountStrategy()
  ]);

  const cart = new ShoppingCart(discountFlow);
  cart.addProduct(laptop, 1);
  cart.addProduct(book, 2);
  cart.addProduct(headphones, 1);

  const total = cart.checkout();
  console.log('final total =', total.toFixed(2));
}

module.exports = { runStrategyDemo };
