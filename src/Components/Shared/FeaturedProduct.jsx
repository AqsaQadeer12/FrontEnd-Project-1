const products = [
  {
    id: 1,
    category: "Clothing",
    name: "Cashmere Crewneck Sweater",
    price: 149,
    oldPrice: 189,
    image: "photo-1.jpg",
    discount: "-20%",
    rating: 4.9
  },
  {
    id: 2,
    category: "Clothing",
    name: "Minimal Leather Jacket",
    price: 299,
    image: "photo-3.jpg",
    discount: "-15%",
    update:"New",
     rating: 5
  },
  {
    id: 3,
    category: "Footwear",
    name: "Minimalist Leather Sneakers",
    price: 165,
    image: "photo-4.jpg",
     rating: 4.1
  },
  {
    id: 4,
    category: "Accessories",
    name: "Aviator Sunglasses",
    price: 145,
    image: "photo-5.jpg",
      discount: "-20%",
      update:"Brand New",
     rating: 4.2
  },
  {
    id: 5,
    category: "Watch",
    name: "Automatic Dress Watch",
    price: 495,
    image: "photo-6.jpg",
     rating: 3.75
  },
  {
    id: 6,
    category: "Jewellery",
    name: "Diamond Pendant Necklace",
    price: 1000,
    image: "photo-7.jpg", 
    rating: 4.9
  },
  {
    id: 7,
    category: "Cloth",
    name: "Italian Wool Overcoat",
    price: 425,
    image: "photo-8.jpg",
    discount: "-19%",
    rating: 4.5
  },
  {
    id: 8,
    category: "Footwear",
    name: "Performance Running Sneaker",
    price: 145,
    image: "photo-9.jpg",
    update:"New",
      rating: 4.8
  }
];
import React from 'react'

function FeaturedProduct() {
  return (
       <div><h1 className='text-2xl font-bold mb-2 ml-8 mt-20 mx-5'>Featured Products</h1>
       <p className='ml-8 text-gray-600'>Discover our handpicked selection of trending items</p>
      <div className="flex flex-wrap mx-2 mt-3">
  {products.map((product) => (

    <div key={product.id} className="lg:w-1/4 md:w-1/2 p-4 w-full">

      <div className="relative h-[400px] w-[280px] rounded overflow-hidden group">

        {product.discount && (
          <span className="absolute top-3 left-3 bg-pink-600 text-white text-xs px-3 py-1 rounded z-10">
            {product.discount}
          </span>
        )}
        {product.update && (
          <span className='absolute top-3 right-3 bg-yellow-400 text-white text-xs px-3 py-1 rounded z-20'>
            {product.update}
          </span>
        )}
        <img
          alt="product"
          src={product.image}
          className="object-cover object-center w-full h-full group-hover:scale-105 transition duration-300"
        />

        {/* Hover Button */}
        <div className="absolute bottom-0  w-full flex justify-center pb-5 opacity-0 group-hover:opacity-100 transition">
          <button className=" bg-fuchsia-600 text-white px-20 py-2 font-semibold cursor-pointer rounded-lg hover: bg-fuchsia-700 transition duration-300">
            Add to Cart
          </button>
        </div>

      </div>

      <div className="mt-4">
        <h3 className="text-gray-500 text-xs tracking-widest mb-1">
          {product.category}
        </h3>
           <span className="flex items-center gap-1">
    <span className="text-yellow-400">★</span>
    <span className="text-gray-700 text-sm font-medium">{product.rating}</span>
  </span>
        <h2 className="text-gray-900 text-lg font-medium">
          {product.name}
        </h2>

        <p className="mt-1 font-semibold">
          <span className="text-pink-600">${product.price}</span>

          {product.oldPrice && (
            <span className="text-gray-400 line-through ml-2">
              ${product.oldPrice}
            </span>
          )}
        </p>

      </div>

    </div>

  ))}

</div>
</div>
  )
}

export default FeaturedProduct
