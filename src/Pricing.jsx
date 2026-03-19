import React from 'react';

import Features from './Features';
const Pricing = (data) => {
    const datas = data.data;
    return (
            < >
           <div className='flex '>
             <div className='border border-red-300 bg-black w-100 h-100 p-5 py-9 rounded-2xl  '>
                {datas.price>30 && <button className='px-2 text-[10px] rounded-full bg-amber-400 text-black'>Most Popular</button>}
                
                <div className='flex gap-20 pt-4 items-center'>
                    <h2 className='font-semibold text-4xl'>{datas.name}</h2>
                    <h5 className='text-[20px]'>{datas.currency} {datas.price}$</h5>
                </div>
                <div className='pt-10'>
                
                        {
                            datas.features.map(feature=><Features features={feature}></Features>)
                        }
                </div>
                <button className='w-[350px] bg-emerald-400 rounded-[5px] mt-3 text-black font-semibold'>Subscribe</button>
            </div>
           </div>
            
            </>
        
    );
};

export default Pricing;