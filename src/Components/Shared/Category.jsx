import React from 'react';

function Category() {
  return (
    <section className="text-gray-600 body-font bg-gray-100">
      <div className="container px-5 py-24 mx-auto flex flex-wrap">
        {/* Header */}
        <div className="flex flex-col items-center justify-center w-full mb-20">
          <h1 className="sm:text-3xl text-2xl font-medium title-font text-gray-900 mb-4 text-center">
            Shop by Category
          </h1>
          <p className="text-center text-base sm:text-lg md:text-xl max-w-2xl">
            Explore our curated collections and find exactly what you're looking for
          </p>
        </div>

        {/* Categories Grid */}
        <div className="flex flex-wrap -m-2">
          {/* Left Column */}
          <div className="flex flex-wrap w-full md:w-1/2">
            <div className="relative w-1/2 p-2 group cursor-pointer">
              <div className="aspect-w-1 aspect-h-1 overflow-hidden rounded-lg">
                <img
                  src="photo-15.jpg"
                  alt="Footwear"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                <div className="absolute bottom-4 left-4 text-white z-10">
                  <h2 className="text-xl font-bold">Footwear</h2>
                  <p>60 Products</p>
                </div>
              </div>
            </div>

            <div className="relative w-1/2 p-2 group cursor-pointer">
              <div className="aspect-w-1 aspect-h-1 overflow-hidden rounded-lg">
                <img
                  src="photo-14.jpg"
                  alt="Fashion Bag"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                <div className="absolute bottom-4 left-4 text-white z-10">
                  <h2 className="text-xl font-bold">Fashion Bag</h2>
                  <p>20 Products</p>
                </div>
              </div>
            </div>

            <div className="relative w-full p-2 group cursor-pointer">
              <div className="aspect-w-2 aspect-h-1 overflow-hidden rounded-lg">
                <img
                  src="photo-10.jpg"
                  alt="Cloths"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                <div className="absolute bottom-4 left-4 text-white z-10">
                  <h2 className="text-xl font-bold">Cloths</h2>
                  <p>80 Products</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-wrap w-full md:w-1/2">
            <div className="relative w-full p-2 group cursor-pointer">
              <div className="aspect-w-2 aspect-h-1 overflow-hidden rounded-lg">
                <img
                  src="photo-13.jpg"
                  alt="Women Special Jewelry"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                <div className="absolute bottom-4 left-4 text-white z-10">
                  <h2 className="text-xl font-bold">Women Special Jewelry</h2>
                  <p>19 Products</p>
                </div>
              </div>
            </div>

            <div className="relative w-1/2 p-2 group cursor-pointer">
              <div className="aspect-w-1 aspect-h-1 overflow-hidden rounded-lg">
                <img
                  src="photo-16.jpg"
                  alt="Necklace"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                <div className="absolute bottom-4 left-4 text-white z-10">
                  <h2 className="text-xl font-bold">Necklace</h2>
                  <p>20 Products</p>
                </div>
              </div>
            </div>

            <div className="relative w-1/2 p-2 group cursor-pointer">
              <div className="aspect-w-1 aspect-h-1 overflow-hidden rounded-lg">
                <img
                  src="photo-17.jpg"
                  alt="Watch"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                <div className="absolute bottom-4 left-4 text-white z-10">
                  <h2 className="text-xl font-bold">Watch</h2>
                  <p>80 Products</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Category;