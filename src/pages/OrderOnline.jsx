import React, { useState } from "react";

const OrderOnline = () => {
  const foodItems = [
    {
      id: 1,
      name: "Cappuccino",
      category: "Coffee",
      description: "Espresso with steamed milk and creamy milk foam.",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Iced Coffee",
      category: "Coffee",
      description: "Cold brewed coffee served with milk and ice.",
      price: 190,
      image:
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Classic Burger",
      category: "Food",
      description: "Grilled patty with cheese, vegetables and house sauce.",
      price: 269,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      name: "Italian Pizza",
      category: "Food",
      description: "Freshly baked pizza loaded with cheese and toppings.",
      price: 399,
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      name: "Creamy Pasta",
      category: "Food",
      description: "Pasta tossed with herbs in our signature creamy sauce.",
      price: 329,
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 6,
      name: "Chocolate Cake",
      category: "Desserts",
      description: "Moist chocolate cake covered with rich chocolate ganache.",
      price: 220,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 7,
      name: "Berry Cheesecake",
      category: "Desserts",
      description: "Creamy cheesecake topped with seasonal berries.",
      price: 260,
      image:
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 8,
      name: "Strawberry Shake",
      category: "Beverages",
      description: "Fresh strawberries blended with chilled creamy milk.",
      price: 190,
      image:
        "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const categories = ["All", "Coffee", "Food", "Desserts", "Beverages"];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const filteredItems =
    selectedCategory === "All"
      ? foodItems
      : foodItems.filter((item) => item.category === selectedCategory);

  const addToCart = (food) => {
    const existingItem = cart.find((item) => item.id === food.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#fdf8f3]">
      {/* Hero */}
      <section className="bg-[#2d1b12] px-4 py-14 text-center text-white sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-[4px] text-amber-400">
          Brew Bliss Delivery
        </p>

        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
          Your Favorites,
          <span className="text-amber-400"> Delivered.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-300">
          Enjoy freshly prepared food and handcrafted coffee from the comfort
          of your home.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_350px]">
          {/* Foods */}
          <div>
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[2px] text-amber-700">
                Order Online
              </p>

              <h2 className="mt-1 text-3xl font-bold text-[#2d1b12]">
                Choose Your Favorites
              </h2>
            </div>

            <div className="mb-8 flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                    selectedCategory === category
                      ? "bg-[#6f4e37] text-white"
                      : "border border-[#6f4e37]/20 bg-white text-[#6f4e37] hover:bg-[#6f4e37] hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {filteredItems.map((food) => (
                <article
                  key={food.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <img
                    src={food.image}
                    alt={food.name}
                    className="h-48 w-full object-cover"
                  />

                  <div className="p-5">
                    <span className="text-xs font-semibold uppercase text-amber-700">
                      {food.category}
                    </span>

                    <h3 className="mt-1 text-xl font-bold text-[#2d1b12]">
                      {food.name}
                    </h3>

                    <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                      {food.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-lg font-bold text-[#6f4e37]">
                        ₹{food.price}
                      </span>

                      <button
                        onClick={() => addToCart(food)}
                        className="rounded-lg bg-[#6f4e37] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#4b3224]"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Cart */}
          <aside>
            <div className="rounded-2xl bg-white p-6 shadow-md lg:sticky lg:top-24">
              <div className="flex items-center justify-between border-b pb-4">
                <h2 className="text-xl font-bold text-[#2d1b12]">
                  Your Order
                </h2>

                <span className="rounded-full bg-[#f5ebe2] px-3 py-1 text-xs font-semibold text-[#6f4e37]">
                  {cart.length} Items
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-4xl">☕</p>

                  <p className="mt-3 font-semibold text-[#2d1b12]">
                    Your cart is empty
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Add something delicious to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-5 py-5">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded-lg object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#2d1b12]">
                          {item.name}
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#6f4e37]">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>

                      <div className="flex items-center rounded-lg border">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="px-2.5 py-1 text-lg"
                        >
                          -
                        </button>

                        <span className="px-1 text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="px-2.5 py-1 text-lg"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t pt-5">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>

                <div className="mt-3 flex justify-between text-sm text-gray-500">
                  <span>Delivery</span>
                  <span>{totalPrice > 0 ? "₹40" : "₹0"}</span>
                </div>

                <div className="mt-4 flex justify-between border-t pt-4">
                  <span className="font-bold text-[#2d1b12]">Total</span>

                  <span className="text-xl font-bold text-[#6f4e37]">
                    ₹{totalPrice > 0 ? totalPrice + 40 : 0}
                  </span>
                </div>

                <button
                  disabled={cart.length === 0}
                  className="mt-6 w-full rounded-xl bg-[#6f4e37] py-3.5 font-semibold text-white transition hover:bg-[#4b3224] disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  Proceed To Checkout
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default OrderOnline;