/*
  Iteration 3
  Patterns integrated:
  - Strategy: discount pipeline
  - Observer: price drop notifications
  - Builder: fluent Product construction
*/

class Product {
  constructor({ name, price, category, stock, categoryDiscountRate = 0, sku = '', brand = '' }) {
    this.name = name;
    this.price = price;
    this.category = category;
    this.stock = stock;
    this.categoryDiscountRate = categoryDiscountRate;
    this.sku = sku;
    this.brand = brand;
  }

  updatePrice(newPrice) {
    this.price = newPrice;
  }
}

class ProductBuilder {
  constructor() {
    this.productData = {
      name: '',
      price: 0,
      category: 'General',
      stock: 0,
      categoryDiscountRate: 0,
      sku: '',
      brand: ''
    };
  }

  withName(name) {
    this.productData.name = name;
    return this;
  }

  withPrice(price) {
    this.productData.price = price;
    return this;
  }

  withCategory(category) {
    this.productData.category = category;
    return this;
  }

  withStock(stock) {
    this.productData.stock = stock;
    return this;
  }

  withCategoryDiscountRate(rate) {
    this.productData.categoryDiscountRate = rate;
    return this;
  }

  withSku(sku) {
    this.productData.sku = sku;
    return this;
  }

  withBrand(brand) {
    this.productData.brand = brand;
    return this;
  }

  build() {
    if (!this.productData.name) {
      throw new Error('Product name is required');
    }

    if (this.productData.price < 0) {
      throw new Error('Product price cannot be negative');
    }

    return new Product(this.productData);
  }
}

class PriceDropSubject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((entry) => entry !== observer);
  }

  notify(payload) {
    this.observers.forEach((observer) => observer.update(payload));
  }
}

class UserPriceAlertObserver {
  constructor(email) {
    this.email = email;
  }

  update({ productName, oldPrice, newPrice }) {
    console.log(
      `[Notification to ${this.email}] ${productName} dropped from $${oldPrice.toFixed(2)} to $${newPrice.toFixed(2)}`
    );
  }
}

class ProductCatalog extends PriceDropSubject {
  constructor(products = []) {
    super();
    this.products = products;
  }

  addProduct(product) {
    this.products.push(product);
  }

  findProductBySku(sku) {
    return this.products.find((product) => product.sku === sku);
  }

  updateProductPrice(sku, newPrice) {
    const product = this.findProductBySku(sku);
    if (!product) {
      throw new Error(`Product with sku ${sku} not found`);
    }

    const oldPrice = product.price;
    product.updatePrice(newPrice);

    if (newPrice < oldPrice) {
      this.notify({ productName: product.name, oldPrice, newPrice });
    }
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

function runPatternsDemo() {
  console.log('Iteration 3: Strategy + Observer + Builder');

  const laptop = new ProductBuilder()
    .withName('Laptop')
    .withPrice(1200)
    .withCategory('Electronics')
    .withStock(5)
    .withCategoryDiscountRate(0.1)
    .withSku('LP-1000')
    .withBrand('NovaTech')
    .build();

  const book = new ProductBuilder()
    .withName('Book')
    .withPrice(30)
    .withCategory('Education')
    .withStock(20)
    .withCategoryDiscountRate(0.05)
    .withSku('BK-1000')
    .withBrand('OpenPages')
    .build();

  const headphones = new ProductBuilder()
    .withName('Headphones')
    .withPrice(200)
    .withCategory('Electronics')
    .withStock(10)
    .withCategoryDiscountRate(0.15)
    .withSku('HP-1000')
    .withBrand('SoundArc')
    .build();

  const catalog = new ProductCatalog([laptop, book, headphones]);
  const observerA = new UserPriceAlertObserver('alice@example.com');
  const observerB = new UserPriceAlertObserver('bob@example.com');
  catalog.subscribe(observerA);
  catalog.subscribe(observerB);

  // Price drop triggers notifications.
  catalog.updateProductPrice('HP-1000', 170);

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

module.exports = { runPatternsDemo };
