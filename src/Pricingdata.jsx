import React, { use } from 'react';
import Pricing from './Pricing';

const Pricingdata = ({pricingData}) => {
    const datas = use(pricingData);
    // console.log(data)
    return (
        <div className='flex gap-3 m-10'>
           {
            datas.map(data=><Pricing key={data.id} data={data}></Pricing>)
           } 
        </div>
    );
};

export default Pricingdata;