import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {

  const {products, search, showSearch} = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(true);
  const [filterProducts,setFilterProducts] = useState([]);
  const [category,setCategory] = useState([]);
  const [subCategory,setSubcategory] = useState([]);
  const [sortType, setSortType] = useState('relevent');

  const toggleCategory = (e)=>{
    if(category.includes(e.target.value)){
      setCategory(prev => prev.filter(item => item !== e.target.value))
    }
    else{
      setCategory(prev=>[...prev,e.target.value])
    }
  }
 useEffect(() =>{
   console.log(category);
 },[category])
 
 const toggleSubCategory= (e) =>{
  if(subCategory.includes(e.target.value)){
    setSubcategory(prev => prev.filter(item => item !== e.target.value))
  }
  else{
    setSubcategory(prev =>[...prev,e.target.value])
  }
 }
 useEffect(()=>{
  console.log(subCategory);
 },[subCategory])
 

 const applyFilter =()=>{

   let productsCopy = products.slice();

   if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
   }

   if(category.length > 0){
    productsCopy = productsCopy.filter(item => category.includes(item.category));
   }

   if(subCategory.length>0){
    productsCopy = productsCopy.filter(item =>subCategory.includes(item.subCategory))
   }
   
   setFilterProducts(productsCopy);

 }

 useEffect(()=>{
  applyFilter();
 },[category,subCategory,search, showSearch,products])

const sortProduct = ()=>{
  let fpCopy = filterProducts.slice();
  
  switch(sortType){
    case 'low-high':
      setFilterProducts(fpCopy.sort((a,b)=>(a.price -b.price)));
      break;

    case 'high-low':
      setFilterProducts(fpCopy.sort((a,b)=>(b.price-a.price)));
      break;
    default:
      applyFilter();
      break;
  }
}
useEffect(()=>{
  sortProduct();
},[sortType])


  useEffect(()=>{
    setFilterProducts(products);
  },[products])

  
  return (
    <div className='flex flex-col sm:flex-row sm:gap-10 pt-10 border-t'>
      {/* Left Side */}
      <div className='min-w-60'>
        <p onClick={()=>{setShowFilter(!showFilter)}} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          <img src={assets.dropdown_icon} className={`${showFilter ? 'rotate-90': ''} h-3 sm:hidden`} alt="" />
        </p>
        {/* Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-6 ${showFilter ? 'block':'hidden'} sm:block`}>
          <p className='mb-3 text-sm text-medium'>CATEGORY</p>
          <div className='flex flex-col gap-2 text-sm text-gray-700 font-light'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Men'}  onChange={toggleCategory}/>Men
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Women'}  onChange={toggleCategory}/>Women
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Kids'} onChange={toggleCategory} />Kids
            </p>
          </div>
        </div>
        {/* Subcategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-6 ${showFilter ? 'block':'hidden'} sm:block`}>
          <p className='mb-3 text-sm text-medium'>TYPES</p>
          <div className='flex flex-col gap-2 text-sm text-gray-700 font-light'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Topwear'} onChange={toggleSubCategory} />Topwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Bottomwear'} onChange={toggleSubCategory} />Bottomwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Winterwear'} onChange={toggleSubCategory} />Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          {/* Sort collection */}
          <select onChange={(e)=>setSortType(e.target.value)} className='border border-gray-500 text-sm px-2'>
            <option value="relevent">Sort by Relevent</option>
            <option value="low-high">Sort by Low to High</option>
            <option value="high-low">Sort by High to Low</option>
          </select>
        </div>
        {/* Rendering collection */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item,index)=>(
              <ProductItem key={index} name={item.name} id={item._id} image={item.image} price={item.price}/>
            ))
          }
        </div>
      </div>
      
    </div>
  )
}

export default Collection
