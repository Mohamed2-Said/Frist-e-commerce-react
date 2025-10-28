import React, { useContext } from 'react'
import CardHeader from './Card/CardHeader'
import { AuthContext } from '../Context/AuthContext'
import DropDownAction from './DropDownAction'

export default function Comment({comment,postUserId,callback}) {


 let {userData} =useContext(AuthContext)
  return <>
   <div className="p-4 bg-gray-100 -mx-3 -mb-3">
            <div className="w-full items-center flex justify-between ">
              <CardHeader
                photo={comment.commentCreator.photo}
                name={comment.commentCreator.name}
                date={comment.createdAt}
              />
             { userData._id===comment.commentCreator._id&&
            userData._id===postUserId &&
            <DropDownAction commentId={comment._id} callback={callback} />
              }
            </div>
            <p className="p-4 pb-0">{comment.content}</p>
          </div>
  
  
  </>
}
