//Immutable shopping cart using spread, map(), and filter()
const cart = [
  {
    id: 1,
    name: "pen",
    quantity: 1,
  },
  {
    id: 2,
    name: "book",
    quantity: 2,
  },
];

const addItems = (oldcart, newItem) => {
  return [...oldcart, newItem];
};

const incrementItem = (oldcart, itemId) => {
  return oldcart.map((item) => {
    if (item.id === itemId) {
      return { ...item, quantity: item.quantity + 1 };
    }
    return item;
  });
};

const removeItem = (oldcart, itemId) => {
  return oldcart.filter((item) => item.id !== itemId);
};

const newcart = addItems(cart, { id: 3, name: "bag", quantity: 3 });
const updatedCart = incrementItem(cart, 2);
const removedcart = removeItem(cart, 1);

console.log("old cart", cart);
console.log("new cart", newcart);
console.log("after incrementing", updatedCart);
console.log("after removing ", removedcart);
