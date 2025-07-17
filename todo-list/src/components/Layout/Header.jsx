import React from 'react'
import logo from '../../assets/MyTodo-logo.png'

const Header = () => {
  return (
    <>
    <header className="bg-gray-900 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              {/* Logo */}
              <img
                src={logo}
                alt="MyTodo Logo"
                className="w-24 h-18 object-contain"
              />
            </div>
            <nav className="flex space-x-8">
              <a href="#features" className="text-gray-200 hover:text-white font-medium transition-colors">Özellikler</a>
              <a href="#pricing" className="text-gray-200 hover:text-white font-medium transition-colors">Fiyatlandırma</a>
              <a href="#contact" className="text-gray-200 hover:text-white font-medium transition-colors">İletişim</a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="text-gray-200 hover:text-white font-medium transition-colors">Giriş Yap</button>
              <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Kaydol
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header