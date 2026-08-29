import React from "react";

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Aarav Sharma",
      role: "Regular Customer",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "One of my favorite cafes in the city. The cappuccino is always perfect and the ambience makes it a great place to relax or work.",
    },
    {
      id: 2,
      name: "Sneha Patil",
      role: "Food Lover",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "The food was absolutely delicious. I especially loved their pasta and cheesecake. The staff was also extremely friendly.",
    },
    {
      id: 3,
      name: "Rahul Verma",
      role: "Coffee Enthusiast",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/46.jpg",
      review:
        "Their coffee tastes genuinely premium. You can tell that they care about the beans, brewing process and presentation.",
    },
    {
      id: 4,
      name: "Priya Desai",
      role: "Local Guide",
      rating: 4,
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      review:
        "Beautiful interior, comfortable seating and really good desserts. It's a wonderful place to spend time with friends.",
    },
    {
      id: 5,
      name: "Aditya Kulkarni",
      role: "Regular Customer",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      review:
        "I have visited several times and the quality has always remained consistent. Their burger and cold coffee combination is excellent.",
    },
    {
      id: 6,
      name: "Ananya Rao",
      role: "Cafe Explorer",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/26.jpg",
      review:
        "The ambience feels warm and welcoming. Definitely one of those places where you want to stay a little longer than planned.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fdf8f3]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#2d1b12] px-4 py-20 text-center text-white sm:py-24">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-amber-500/10" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-amber-500/10" />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-amber-400">
            Customer Stories
          </p>

          <h1 className="mt-3 text-4xl font-bold sm:text-5xl md:text-6xl">
            Loved By Our Guests
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-300">
            Great coffee brings people together. Here is what our customers
            have to say about their Brew Bliss experience.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="relative z-10 mx-auto -mt-8 max-w-5xl px-4">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-4">
          <div className="border-b border-r p-6 text-center md:border-b-0">
            <h3 className="text-3xl font-bold text-[#6f4e37]">4.9</h3>
            <p className="mt-1 text-sm text-gray-500">Average Rating</p>
          </div>

          <div className="border-b p-6 text-center md:border-b-0 md:border-r">
            <h3 className="text-3xl font-bold text-[#6f4e37]">2K+</h3>
            <p className="mt-1 text-sm text-gray-500">Happy Guests</p>
          </div>

          <div className="border-r p-6 text-center">
            <h3 className="text-3xl font-bold text-[#6f4e37]">98%</h3>
            <p className="mt-1 text-sm text-gray-500">Recommend Us</p>
          </div>

          <div className="p-6 text-center">
            <h3 className="text-3xl font-bold text-[#6f4e37]">5+</h3>
            <p className="mt-1 text-sm text-gray-500">Years Serving</p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-amber-700">
            Testimonials
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#2d1b12] sm:text-4xl">
            What People Are Saying
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="relative rounded-2xl bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <span className="absolute right-6 top-4 font-serif text-6xl text-[#6f4e37]/10">
                “
              </span>

              <div className="mb-5 flex gap-1 text-lg text-amber-500">
                {Array.from({ length: 5 }, (_, index) => (
                  <span key={index}>
                    {index < review.rating ? "★" : "☆"}
                  </span>
                ))}
              </div>

              <p className="min-h-30 text-sm leading-7 text-gray-600 sm:text-base">
                "{review.review}"
              </p>

              <div className="mt-7 flex items-center gap-4 border-t pt-5">
                <img
                  src={review.image}
                  alt={review.name}
                  className="h-12 w-12 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-[#2d1b12]">
                    {review.name}
                  </h3>

                  <p className="text-xs text-gray-500">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Reviews;