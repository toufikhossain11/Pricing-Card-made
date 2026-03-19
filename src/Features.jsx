import React from 'react';
import { AArrowDown, Check } from 'lucide-react'
const Features = (features) => {
    console.log(features.features)
    return (
        <div>
            <p className='flex gap-3'>
                <Check className='text-amber-500'></Check>
                {features.features}
            </p>
        </div>
    );
};

export default Features;