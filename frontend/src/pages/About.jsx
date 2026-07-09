import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='text-2xl text-center pt-8 border-t'>
      <Title text1={'ABOUT'} text2={'US'} />
      <div className='my-10 flex flex-col md:flex-row  gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600' >
          <p>We believe that shopping should be simple, enjoyable, and trustworthy. Our goal is to bring together a carefully selected collection of quality products at affordable prices, making it easier for customers to find exactly what they need. From everyday essentials to the latest trends, we focus on delivering value, convenience, and a seamless shopping experience.</p>
          <p>Customer satisfaction is at the heart of everything we do. We are committed to offering reliable service, secure shopping, fast delivery, and responsive support every step of the way. As we continue to grow, our mission remains the same: to build lasting relationships with our customers by providing exceptional products and a shopping experience they can rely on.</p>
          <b className='text-gray-700'>Our Mission</b>
          <p>Our mission is to make online shopping simple, convenient, and accessible for everyone. We strive to offer high-quality products at competitive prices while providing a secure, reliable, and enjoyable shopping experience. By putting our customers first, we aim to build lasting trust through excellent service, fast delivery, and continuous innovation.</p>
        </div>
      </div>

      <div className='text-4xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>We carefully select every product to ensure it meets high standards of quality, durability, and value. Our commitment is to provide products you can trust with every purchase.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Enjoy a smooth and hassle-free shopping experience with easy navigation, secure payments, and fast, reliable delivery. Shopping with us is designed to be simple from start to finish.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional customer Service:</b>
          <p className='text-gray-600'>Our dedicated support team is always ready to assist you. Whether you have questions about a product, an order, or need help after your purchase, we're here to ensure a positive experience every step of the way.</p>
        </div>

      </div>
      
      
    </div>
  )
}

export default About
