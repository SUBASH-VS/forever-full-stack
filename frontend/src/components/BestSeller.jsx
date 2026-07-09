import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';


const BestSeller = () => {

    const {products} = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(()=>{
        const bestProduct = products.filter((item) => (item.bestseller));
        setBestSeller(bestProduct.slice(-5))
    },[products])
    
  return (
    <div className='my-5'>
        <div className='text-center text-3xl py-8'>
        <Title text1={"BEST"} text2={"SELLER"}/>
        <p className='text-gray-500 text-sx sm:text-sm md:text-base'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis officiis reprehenderit labore nisi laboriosam? At.
        </p>
        </div>

        {/* Rendering Products */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 gap-y-6'>
            {
                bestSeller.map((item,index) =>(
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
                ))
            }

        </div>
      
    </div>
    
  )
}

export default BestSeller
