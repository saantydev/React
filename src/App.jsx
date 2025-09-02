import React, { useState } from 'react'
import './App.css'
import Header from './Header'
import Menu from './Menu.jsx'
import Footer from './Footer'
import Article from './components/Article'

const App = () => {
  const [activeTab, setActiveTab] = useState('MENU')

  const handleTabChange = (tab) => {
    setActiveTab(tab)
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'MENU':
        return <Menu />
      case 'DETAILS':
        return <Article nombreArticulo="Detalles del Restaurante" descripcionArticulo="Información detallada sobre nuestro restaurante." precioArticulo="$0" />
      case 'REVIEWS':
        return <Article nombreArticulo="Reseñas" descripcionArticulo="Opiniones de nuestros clientes." precioArticulo="$0" />
      default:
        return <Menu />
    }
  }

  return (
    <>
    <Header />
    {renderContent()}
    <Footer onTabChange={handleTabChange} />
    </>
  )
}

export default App