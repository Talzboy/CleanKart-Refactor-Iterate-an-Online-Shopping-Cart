/*
  Iteration 0 (Messy Baseline)
  Intentionally poor structure for refactoring practice.
*/

function runMessyDemo() {
  console.log('Iteration 0: Messy Baseline');

  // Very messy product representation and repeated logic
  const products = [
    { n: 'Laptop', p: 1200, c: 'Electronics', stock: 5, d: 0.1 },
    { n: 'Book', p: 30, c: 'Education', stock: 20, d: 0.05 },
    { n: 'Headphones', p: 200, c: 'Electronics', stock: 10, d: 0.15 }
  ];

  const cart = [];

  function add(name, qty) {
    for (let i = 0; i < products.length; i++) {
      if (products[i].n === name) {
        if (products[i].stock >= qty) {
          cart.push({ n: products[i].n, p: products[i].p, q: qty, d: products[i].d, c: products[i].c });
          products[i].stock = products[i].stock - qty;
          console.log('added');
        } else {
          console.log('no stock');
        }
      }
    }
  }

  function total(userType, coupon) {
    let t = 0;
    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];
      let line = item.p * item.q;

      // duplicated and tangled discount logic
      if (item.c === 'Electronics') {
        line = line - line * item.d;
      }

      if (userType === 'premium') {
        line = line - line * 0.1;
      }

      if (coupon === 'SAVE10') {
        line = line - 10;
      }

      t = t + line;
    }

    if (t > 500) {
      t = t - 20;
    }

    // dead-ish tax logic mixed in checkout
    let tax = 0;
    if (t > 100) {
      tax = t * 0.08;
    } else {
      tax = t * 0.03;
    }

    t = t + tax;
    return t;
  }

  add('Laptop', 1);
  add('Book', 2);
  add('Headphones', 1);

  const final = total('premium', 'SAVE10');
  console.log('final total =', final.toFixed(2));
}

module.exports = { runMessyDemo };
