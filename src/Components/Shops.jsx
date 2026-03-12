import React from 'react'

const product=[
{
    id:1,
    cate: "Clothing",
    name: "Minimal Leather Jacket",
    Image:"photo-3.jpg",
    price: 299,
    rating: 4.8
},
{
    id:2,
    cate: "Clothing",
    name: "Cashmere Crewneck Sweater",
    Image:"photo-1.jpg",
    price: 189,
    rating: 4.9
},
{
    id:3,
    cate: "Accessories",
    name: "Aviator Sunglasses",
    Image:"photo-5.jpg",
    price: 145,
    rating: 4.7
},
{
    id:4,
    cate: "Bag",
    name: "Leather Crossbody Bag",
    Image:"photo-14.jpg",
    price: 225,
    rating: 4.6
},
{
    id:5,
    cate: "FootWear",
    name: "Minimalist Leather Sneakers",
    Image:"photo-4.jpg",
    price: 165,
    rating: 4.8
},
{
    id:6,
    cate: "Jewellery",
    name: "Gold Vermeil Hoop Earrings",
    Image:"photo-24.jpg",
    price: 78,
    rating: 4.9
},
{
    id:7,
    cate: "Watches",
    name: "Automatic Dress Watch",
    Image:"photo-6.jpg",
    price: 495,
    rating: 4.7
},
{
    id:8,
    cate: "Clothing",
    name: "Relaxed Linen Blazer",
    Image:"photo-25.jpg",
    price: 245,
    rating: 4.6
},
{
    id:9,
    cate: "Bags",
    name: "Canvas & Leather Tote",
    Image:"photo-26.jpg",
    price: 175,
    rating: 4.7
},
{
    id:10,
    cate: "Jewellery",
    name: "Diamond Pendant Necklace",
    Image:"photo-7.jpg",
    price: 350,
    rating: 4.9
},
{
    id:11,
    cate: "Jewellery",
    name: "Aviator Sunglasses",
    Image:"photo-5.jpg",
    price: 145,
    rating: 4.7
},
{
    id:11,
    cate: "Fashion",
    name: "Watch",
    Image:"photo-17.jpg",
    price: 145,
    rating: 4.7
}
]

function Shops() {
  return (

    <div className='bg-white min-h-screen'>

      <div className='max-w-7xl mx-auto px-6 py-4 text-gray-500 text-sm'>
        Home &gt; New Arrivals
      </div>

      <div className='max-w-7xl mx-auto px-6 pb-4 grid grid-cols-4 gap-10'>

     
        <div>

          <h2 className='text-lg font-semibold mb-4'>Categories</h2>

          <ul className='space-y-3 text-gray-600'>
            <li className='text-fuchsia-600 font-semibold'>All Products</li>
            <li className='hover:text-fuchsia-500 cursor-pointer hover:underline'>Clothing (128)</li>
            <li className='hover:text-fuchsia-500 cursor-pointer hover:underline'>Accessories (52)</li>
            <li className='hover:text-fuchsia-500 cursor-pointer hover:underline'>Footwear (65)</li>
            <li className='hover:text-fuchsia-500 cursor-pointer hover:underline'>Bags (45)</li>
            <li className='hover:text-fuchsia-500 cursor-pointer hover:underline'>Jewelry (54)</li>
            <li className='hover:text-fuchsia-500 cursor-pointer hover:underline'>Watches (13)</li>
          </ul>

          <h2 className='text-lg font-semibold mt-10 mb-4'>Price Range</h2>

          <div className='space-y-3 text-gray-600'>
            <label className="flex gap-2">
              <input type="checkbox"/>Under $150
            </label>

            <label className="flex gap-2">
              <input type="checkbox"/>$50 - $100
            </label>

            <label className="flex gap-2">
              <input type="checkbox"/>$100-$200
            </label>

            <label className="flex gap-2">
              <input type="checkbox"/>Over $200
            </label>
          </div>

        </div>

        {/* Products Section */}
        <div className='col-span-3'>

          <h1 className='text-3xl font-bold mb-6'>All Products</h1>

          <div className='grid grid-cols-3 gap-8'>

            {product.map((item)=>(
              
              <div
              key={item.id}
              className='bg-white rounded-xl shadow hover:shadow-lg transition p-4'>

                <img
                src={item.Image}
                alt={item.name}
                className='rounded-lg w-full h-64 object-cover'
                />

                <h3 className='mt-4 font-semibold'>
                  {item.name}
                </h3>

                <p className='text-gray-500'>
                  ${item.price}
                </p>

                <p className='text-yellow-500'>
                  ⭐ {item.rating}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  )
}

export default Shops