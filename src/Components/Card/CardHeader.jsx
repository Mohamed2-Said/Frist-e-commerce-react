import React from 'react'
import userImage from '../../assets/WhatsApp Image 2025-08-18 at 01.18.20_36623550.jpg'
export default function CardHeader({photo,name,date}) {
  return <>
  
   <div className="flex">
      <img onError={(e)=>e.target.src=userImage} className=" rounded-full w-10 h-10 mr-3" src={photo} alt={name} />
        <div>    
          <h3 className="text-md font-semibold ">{name}</h3>
          <p className="text-xs text-gray-500">{date.split('.',1).join().replace('T',' ')}</p>
        </div>
      </div>
  
  </>
  
}
