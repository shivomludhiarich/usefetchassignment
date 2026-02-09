import React from 'react'
import useFetch from '../hooks/useFetch'

const Datadisplay = () => {

    const {Data, Loading, Error}=useFetch(
        'https://api.escuelajs.co/api/v1/products'
    );

    if(Loading){
        return (
        <div className='min-h-screen flex justify-center items-center'>
        <h2 className='text-white font-bold text-3xl'>Loading...</h2>
        </div>
        )
    }

    if(Error){
        return (
        <div className='min-h-screen flex justify-center items-center'>
        <h2 className='text-red-600 font-bold text-3xl'>Error: {Error}</h2>
        </div>
        )
    }


    return (
  <div className="min-h-screen flex flex-col items-center">
    <h2 className="text-white text-6xl font-bold mb-10">Photos</h2>

    <div className="grid grid-cols-4 gap-6">
      {Data.slice(0,8).map(product => (
        <img
          key={product.id}
          className="h-64 w-64 object-cover rounded-2xl"
          src={product.images[0]}
          alt={product.title}
        />
      ))}
    </div>
  </div>
);

    }

export default Datadisplay
