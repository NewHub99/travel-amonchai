import React from 'react'
import MainLayout from './../templates/MainLayout';

const Home = () => {
  return (
    <MainLayout>
      <div className="container mx-auto py-10 px-4"> 
        {/* หัวข้อกลางหน้า */}
        <h1 className="text-4xl font-bold text-sky-600 text-center mb-6">
          Blue Horizon
        </h1>
        
        <hr className="mb-8 border-t-2 border-sky-100" />
        
        {/* จัดวางรูปภาพให้กึ่งกลาง */}
        <div className="flex justify-center">
          <img 
            src="/blue-horizon.png" 
            alt="Blue Horizon Hero" 
            className="rounded-xl shadow-lg max-w-full h-auto"
          />
        </div>

        <div className="mt-8 text-gray-700 leading-relaxed text-center">
        </div>
      </div>
    </MainLayout>
  )
}

export default Home