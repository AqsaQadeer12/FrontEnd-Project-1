import React from 'react'

function Hero() {
  return (
    <section
      className="text-gray-600 body-font bg-cover bg-center"
      style={{ backgroundImage: "url('/a.jpg')" }}
    >
      {/* Gradient Overlay */}
      <div className="bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-gray-500/50 ">
        
        <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">

          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center w-[50%] ml-5">
              <h3 className='text-white bg-gray-600 p-1 rounded-[10px] cursor-pointer px-3'>Spring/Summer 2032 Collection</h3>
            <h1 className="text-6xl text-white font-bold leading-18">
                    Elevate Your
               <br className="hidden lg:inline-block"/>
                 <span className="text-fuchsia-600"> Everyday Style </span>
             </h1>

            <p className="mb-8 mt-8 text-gray-200 w-150 text-[20px]">
              Discover curated collections of premium fashion and lifestyle products.
              Timeless designs crafted for the modern individual.
            </p>

            <div className="flex justify-center mt-8 ">
              <button className="inline-flex text-white bg-fuchsia-600 py-2 px-6 hover:bg-fuchsia-700 rounded text-lg cursor-pointer">
                Shop Collection
              </button>

              <button className="ml-4 inline-flex text-gray-900 bg-gray-500 py-2 px-6 hover:bg-gray-600 rounded text-lg text-white cursor-pointer">
                Browser Category
              </button>

            </div>
              <hr className='bg-gray-500 h-[2px] w-[70%] mt-10'/>
          </div>
        </div>
      </div>
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 bg-white pt-5 px-6"> 
        <div class="flex items-start gap-4"> 
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-fuchsia-200 text-fuchsia-900 dark:bg-primary-900/30 dark:text-primary-400"> 
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0 bg-pink"></path> </svg>    
             </div>
             
              <div>
             <h3 class="font-semibold text-gray-900 dark:text-white">Free Shipping</h3> <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">Free shipping on all orders over $100. Express delivery available.</p> </div> </div><div class="flex items-start gap-4"> 
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-fuchsia-200 text-fuchsia-900 dark:bg-primary-900/30 dark:text-primary-400">  <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path> </svg>   </div> <div> <h3 class="font-semibold text-gray-900 dark:text-white">Secure Payment</h3> <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">Your payment information is processed securely with SSL encryption.</p> </div> </div><div class="flex items-start gap-4">
                 <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-fuchsia-200 text-fuchsia-900 dark:bg-primary-900/30 dark:text-primary-400">   <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path> </svg>  </div> <div> <h3 class="font-semibold text-gray-900 dark:text-white">Easy Returns</h3> <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">30-day return policy. No questions asked, hassle-free returns.</p> </div> </div><div class="flex items-start gap-4"> <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-fuchsia-200 text-fuchsia-900 dark:bg-primary-900/30 dark:text-primary-400">    <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path> </svg> </div> <div> <h3 class="font-semibold text-gray-900 dark:text-white">24/7 Support</h3> <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">Our support team is available around the clock to assist you.</p> </div> </div> </div>
    </section>
  )
}

export default Hero