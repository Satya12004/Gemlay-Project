import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'

const Home = () => {
  const [products, setproducts] = useState([]);
  console.log(products)
  async function getproducts() {
    let res=await fetch('https://dummyjson.com/products?limit=0')
    let data= await res.json()
    console.log(data)
    setproducts(data.products)
  } 
  useEffect(()=>{
   getproducts()
  },[])
 
  return (
    <div>
      <Navbar/>
      <div>
        <img src="https://cdn.gemlay.com/media/gemlay//images/banner-1st-desktop-banner-1762858881363.jpg" alt="" />
      </div>
      <div className='bg-blue-300'>
      <h1 className='bg-blue-400 h-20 w-50 m-auto rounded-2xl flex justify-center py-5 text-2xl'>Our Products</h1>
      </div>
     
 <div className='grid lg:grid-cols-3 sm:grid-cols-2'>
      {
      products.map((ele,i)=>{
   return <div className="bg-white border border-gray-200 shadow-md w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4">
  <div className="">
    <img src={ele.images[0]} className="w-full h-80 object-cover bg-gray-300" alt="Card image" />
  </div>
  <div className="p-6">
    <h3 className="text-slate-900 text-xl font-semibold">{ele.brand}</h3>
    <p className="mt-3 text-sm text-slate-500 leading-relaxed">{ele.description}
    
    </p>
    <button type="button" className="mt-6 px-6 py-2.5 rounded-lg text-white text-sm font-medium tracking-wider border-none outline-none bg-blue-600 hover:bg-blue-700 active:bg-blue-600 cursor-pointer">Buy Now</button>
  </div>
</div>
   

      })
     }
 </div>
    </div>
  )
}

export default Home
