import React from 'react'
import { ItemMenu } from './components/ItemMenu'
import comida from "./assets/milanesa.jpg"
import { Dishes } from "./components/Dishes"
import { getApi } from "./api_simulation/getApi"
import data from "./api_simulation/foods.json"
const Menu = () => {
  const apiResponse = data;

  return (
    <>
      {apiResponse.map((item, index) => {
        return (
          <ItemMenu
          key={index}
            name={item.nombre}
            description={item.description}
            image={item.image}
          />
        );
      })}

    </>
  )
}

export default Menu