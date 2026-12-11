import React from 'react'

export default function CatalogoPage(){
  return (
    <div className='flex flex-col h-full w-full pt-30 px-20'>
      <div className='flex w-full h-[10%] justify-between'>
        <h2>Catálogo de items</h2>
        <button className='bg-[#16245A]'>Novo item</button>
      </div>

        <div className='flex flex-col w-full h-[10%]'>
            <h3>Filtro de item</h3>
            <input type="text" className='w-full h-full'/>
        </div>
    </div>
  )
}


