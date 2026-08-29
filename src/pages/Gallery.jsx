import React from "react";

const Gallery = () => {
  const galleryImages = [
    {
      id: 1,
      title: "Freshly Brewed Coffee",
      category: "Coffee",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 2,
      title: "Cozy Cafe Interior",
      category: "Interior",
      image:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 3,
      title: "Perfect Breakfast",
      category: "Food",
      image:
        "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 4,
      title: "Coffee Art",
      category: "Coffee",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 5,
      title: "Delicious Desserts",
      category: "Desserts",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 6,
      title: "Cafe Moments",
      category: "Experience",
      image:
        "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 7,
      title: "Our Barista",
      category: "Experience",
      image:
        "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 8,
      title: "Sweet Treats",
      category: "Desserts",
      image:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 9,
      title: "Evening Ambience",
      category: "Interior",
      image:
        "https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=1000&q=80",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fdf8f3]">
      {/* Hero */}
      <section
        className="relative flex min-h-[45vh] items-center justify-center bg-cover bg-center px-4"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,16,8,.62), rgba(30,16,8,.62)), url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="text-center text-white">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-amber-300">
            Moments At Brew Bliss
          </p>

          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            Our Gallery
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-200 sm:text-base">
            A glimpse into our coffee, food, people and the warm experiences
            that make every visit memorable.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-700">
            Brew • Taste • Experience
          </span>

          <h2 className="mt-2 text-3xl font-bold text-[#2d1b12] sm:text-4xl">
            Life At Brew Bliss
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Every picture tells a story — from carefully crafted coffee to
            unforgettable moments shared around the table.
          </p>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {galleryImages.map((item, index) => (
            <div
              key={item.id}
              className="group relative mb-5 break-inside-avoid overflow-hidden rounded-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className={`w-full object-cover transition duration-500 group-hover:scale-110 ${
                  index % 3 === 0
                    ? "h-80"
                    : index % 3 === 1
                    ? "h-64"
                    : "h-96"
                }`}
              />

              <div className="absolute inset-0 flex items-end bg-linear-to-t from-black/80 via-black/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[2px] text-amber-300">
                    {item.category}
                  </p>

                  <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Gallery;