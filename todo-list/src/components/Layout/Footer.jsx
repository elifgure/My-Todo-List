import React from 'react'
import logo from '../../assets/MyTodo-logo-transparent.png'

const Footer = () => {
  return (
    <>
      <footer className="bg-white text-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={logo}
                  alt="MyTodo Logo"
                  className="w-20 h-18 object-contain"
                />
              </div>
              <p className="text-gray-600">
                Zamanınızı en verimli şekilde kullanmanız için tasarlanmış modern todo uygulaması.
              </p>
            </div>
            
            <div>
              <h5 className="font-medium mb-4">Ürün</h5>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900 transition-colors">Özellikler</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Fiyatlandırma</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-medium mb-4">Destek</h5>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900 transition-colors">Yardım Merkezi</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">İletişim</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Durum</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-medium mb-4">Şirket</h5>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900 transition-colors">Hakkımızda</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Kariyer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; 2024 MyTodo. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer></>
  )
}

export default Footer