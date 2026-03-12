let Data=[
{
    id:1,
    image:"photo-22.jpg",
    text:"Finally found a brand that balances quality, style, and sustainability. Every purchase has exceeded my expectations.",
    title:"Alexandra Chen",
    Cate:"Los Angeles, CA"
},
{
     id:2,
    image:"photo-21.jpg",
    text:"Finally found a brand that balances quality, style, and sustainability. Every purchase has exceeded my expectations.",
    title:"Marcus Johnson",
    Cate:"Chicago, IL"
},
{
    id:3,
    image:"photo-23.jpg",
    text:"Finally found a brand that balances quality, style, and sustainability. Every purchase has exceeded my expectations.",
    title:"Sophie Williams",
    Cate:"Miami, FL"
}
]

import React from 'react'

function Review() {
  return (
    <div className='my-10 mx-5'>
         <h1 className='text-center font-bold text-4xl mt-5'>What Our Customers Say</h1>
        <p className='text-center text-gray-600 mb-8 mt-8'>Join thousands of satisfied customers who love shopping with us</p>
    <div className='flex flex-wrap m-4 '>
      {Data.map((item)=>(
          <div key={item.id} className='lg:w-1/3 lg:mb-0 mb-6 p-4 mt-1'>
           <div className="h-full text-center bg-gray-100 p-8 rounded border-1 border-gray-300 shadow-md">
             <img src={item.image} alt="" className="w-20 h-20 mb-8 object-cover object-center rounded-full inline-block border-2 border-gray-200 bg-gray-100" />
             <p className="leading-relaxed">{item.text}</p>
             <h3  className="inline-block h-1 w-60 rounded  mt-4 mb-4 flex flex-col gap-4">Customer Name:  {item.title}</h3>
             <p className="text-gray-500 font-semibold">Location: {item.Cate}</p> 
             
             <span className="bg-green-500 mt-8 text-white text-xs font-bold px-1 py-1 rounded-full ">Verified</span>
             
           </div>
        </div>
      ))}
    </div>
      </div>
  )
}

export default Review
