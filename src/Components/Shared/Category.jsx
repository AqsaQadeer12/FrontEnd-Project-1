import React from 'react'

function Category() {
  return (
    <section class="text-gray-600 body-font bg-gray-100">
  <div class="container px-5 py-24 mx-auto flex flex-wrap">
    <div class="flex flex-col items-center justify-center w-full mb-20 mx-50 flex-wrap">
      <h1 class="sm:text-3xl text-2xl font-medium title-font text-gray-900 lg:w-1/3 lg:mb-0 mb-4">Shop by Category</h1>
      <p class="lg:pl-6 lg:w-2/3 mx-auto leading-relaxed text-base  mt-3">Explore our curated collections and find exactly what you're looking for</p>
    </div>
    <div class="flex flex-wrap md:-m-2 -m-1">
       
       <div class="flex flex-wrap w-1/2">
         <div className="relative w-75 h-75 overflow-hidden rounded-lg group cursor-pointer">
            <img src="photo-15.jpg" alt="Footwear" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"/>
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                   <div className="absolute bottom-4 left-4 text-white z-10">
                     <h2 className="text-xl font-bold">Footwear</h2>
                     <p>60 Products</p>
                   </div>
                </div>  
       <div className="relative w-75 h-75 overflow-hidden rounded-lg group cursor-pointer">
            <img src="photo-14.jpg" alt="Footwear" className="w-full h-full ml-3 rounded-2xl object-cover transition-transform duration-300 group-hover:scale-105"/>
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition"></div>
                   <div className="absolute bottom-4 left-5 ml-2 text-white z-10">
                     <h2 className="text-xl font-bold">Fashon Bag</h2>
                     <p>20 Products</p>
                   </div>
                </div>  
       <div className="relative w-150 h-100 mt-2 overflow-hidden rounded-lg group cursor-pointer">
            <img src="photo-10.jpg" alt="Footwear" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"/>
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                   <div className="absolute bottom-4 left-4 text-white z-10">
                     <h2 className="text-xl font-bold">Cloths</h2>
                     <p>80 Products</p>
                   </div>
                </div>  
      </div>
      <div class="flex flex-wrap w-1/2">
        <div className="relative w-150 h-100 mt-2 overflow-hidden rounded-lg group cursor-pointer">
            <img src="photo-13.jpg" alt="Footwear" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"/>
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                   <div className="absolute bottom-4 left-4 text-white z-10">
                     <h2 className="text-xl font-bold">Women Special Jewelery</h2>
                     <p>19 Products</p>
                   </div>
                </div>  
         <div className="relative w-75 h-75 overflow-hidden mt-2 rounded-lg group cursor-pointer">
            <img src="photo-16.jpg" alt="Footwear" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"/>
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                   <div className="absolute bottom-4 left-4 text-white z-10">
                     <h2 className="text-xl font-bold">NeckLace</h2>
                     <p>20 Products</p>
                   </div>
                </div>  
         <div className="relative w-75 h-75 overflow-hidden mt-2 ml-2 rounded-lg group cursor-pointer">
            <img src="photo-17.jpg" alt="Footwear" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"/>
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
                   <div className="absolute bottom-4 left-4 text-white z-10">
                     <h2 className="text-xl font-bold">Watch</h2>
                     <p>80 Products</p>
                   </div>
                </div>  
      </div>
    </div>
  </div>
</section>
  )
}

export default Category
