

import './App.css'
import { Suspense } from 'react'
import Pricingdata from './Pricingdata'
const pricingData = fetch('pricing.json').then(res=>res.json())
function App() {

  return (
    <>
     {/* <div className='border border-red-300 bg-black w-100 h-100 p-5 py-9 rounded-2xl '>
      <button className='px-2 rounded-full bg-amber-400 text-black'>Most Popular</button>
      <div className='flex gap-10 pt-4 items-center'>
        <h2 className='font-semibold text-5xl'>Premium</h2>
        <h5 className='text-[25px]'>$29/mo</h5>
      </div>
      <div className='pt-10'>
        <p className='flex gap-3'>
        <Check className='text-amber-500'></Check> 
        High-resolution image generation
        </p>
        <p className='flex gap-3'>
        <Check className='text-amber-500'></Check> 
         Batch processing capabilities
        </p>
        <p className='flex gap-3'>
        <Check className='text-amber-500'></Check> 
         AI-driven image enhancements
        </p>
        <p className='flex gap-3'>
        <Check className='text-amber-500'></Check> 
        Seamless cloud integration
        </p>
        <p className='flex gap-3'>
        <Check className='text-amber-500'></Check> 
         Real-time collaboration tools
        </p>
      </div>
      <button className='w-[350px] bg-emerald-400 rounded-[5px] mt-3 text-black font-semibold'>Subscribe</button>
     </div> */}
     <Suspense fallback={<span class="loading loading-spinner loading-xl"></span>}>
      <Pricingdata  pricingData={pricingData}></Pricingdata>
     </Suspense>
    </>
  )
}

export default App
