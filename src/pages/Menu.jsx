import React, { useState } from "react";

const Menu = () => {
  const categories = [
    "All",
    "Coffee",
    "Fast Food",
    "Desserts",
    "Beverages",
    "Special Dishes",
  ];

  const menuItems = [
    {
      id: 1,
      name: "Cappuccino",
      category: "Coffee",
      price: 180,
      description:
        "Rich espresso topped with steamed milk and a smooth layer of foam.",
      image:
        "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      name: "Classic Espresso",
      category: "Coffee",
      price: 120,
      description:
        "A bold and aromatic shot of freshly brewed premium coffee.",
      image:
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      name: "Cheese Burger",
      category: "Fast Food",
      price: 249,
      description:
        "Juicy grilled patty layered with cheese and fresh vegetables.",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 4,
      name: "Crispy French Fries",
      category: "Fast Food",
      price: 149,
      description:
        "Golden and crispy fries seasoned with our signature spices.",
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 5,
      name: "Chocolate Cake",
      category: "Desserts",
      price: 220,
      description:
        "Rich chocolate cake with creamy chocolate ganache and soft layers.",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 6,
      name: "Berry Cheesecake",
      category: "Desserts",
      price: 260,
      description:
        "Creamy cheesecake finished with fresh berries and berry sauce.",
      image:
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 7,
      name: "Fresh Lime Soda",
      category: "Beverages",
      price: 110,
      description:
        "Refreshing lime soda served chilled with fresh mint and lemon.",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 8,
      name: "Strawberry Shake",
      category: "Beverages",
      price: 190,
      description:
        "Creamy strawberry milkshake made with fresh strawberries.",
      image:
        "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 9,
      name: "Creamy Pasta",
      category: "Special Dishes",
      price: 320,
      description:
        "Pasta tossed in our house-made creamy sauce with herbs and cheese.",
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 10,
      name: "Cafe Special Pizza",
      category: "Special Dishes",
      price: 399,
      description:
        "Stone-baked pizza loaded with cheese, vegetables and special sauce.",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#fdf8f3]">
      {/* Hero */}
      <section
        className="relative flex min-h-[45vh] items-center justify-center bg-cover bg-center px-4"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,16,8,.65), rgba(30,16,8,.65)), url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="text-center text-white">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-amber-300">
            Taste The Difference
          </p>

          <h1 className="mb-4 text-4xl font-bold sm:text-5xl md:text-6xl">
            Our Menu
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-200 sm:text-base">
            Discover handcrafted coffee, delicious meals and sweet treats
            prepared with quality ingredients.
          </p>
        </div>
      </section>

      {/* Menu */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-amber-700">
            Made With Love
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#2d1b12] sm:text-4xl">
            Explore Our Favorites
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            From your morning coffee to an evening dessert, there is something
            special for every craving.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition duration-300 ${
                selectedCategory === category
                  ? "bg-[#6f4e37] text-white shadow-md"
                  : "border border-[#6f4e37]/30 bg-white text-[#6f4e37] hover:bg-[#6f4e37] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="h-60 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                      {item.category}
                    </span>

                    <h3 className="mt-1 text-xl font-bold text-[#2d1b12]">
                      {item.name}
                    </h3>
                  </div>

                  <span className="shrink-0 text-lg font-bold text-[#6f4e37]">
                    ₹{item.price}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Menu;