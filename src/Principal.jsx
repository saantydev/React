import React from 'react'
import Article from './components/article/Article.jsx'
const Principal = ( {contenido} ) => {
  return (
    <div>
        {contenido}
        <br />
        <div className='articulos'>
           <Article nombreArticulo="Remera" descripcionArticulo="Tela de algodon" precioArticulo="$4999,99"></Article>
        </div>
    </div>
  )
}

export default Principal