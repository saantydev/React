import React from 'react'
import {TabBar} from "./components/TabBar.jsx"
const Footer = ({ onTabChange }) => {
  return (
    <TabBar onTabChange={onTabChange} />
  )
}

export default Footer