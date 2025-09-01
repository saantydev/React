import React from 'react'
import './App.css'
import Header from './Header'
import Menu from './Menu.jsx' 
import {TabBar} from './components/TabBar.jsx'
const App = () => {
  return (
    <>
    <Header />
    <Menu  />
    <TabBar />
    </>
  )
}

export default App