import React, { useContext, useState } from "react";
//import userImage from "../assets/WhatsApp Image 2025-08-18 at 01.18.20_36623550.jpg";
import CardHeader from "./Card/CardHeader";
import CardBody from "./Card/CardBody";
import CardFooter from "./Card/CardFooter";
import Comment from "./Comment";
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from "@heroui/react";
import { createCommentApi, getPostCommentsApi } from "../Services/commentServices";
import { AuthContext } from "../Context/AuthContext";
import DropDownAction from "./DropDownAction";
import CreatePost from "./CreatePost";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../main";
export default function PostCard({ post, commentLimit,callback }) {
  const [commentContent, setCommentContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [comment, setComment] = useState(post.comments);
  const [isUpdating, setIsUpdating] = useState(false);
     const {userData} =useContext(AuthContext)


  // async function createComment(e) {
  //   e.preventDefault();
  //   setLoading(true);
  //   const response = await createCommentApi(commentContent, post.id);
  //   if (response.message) {
  //     // setComment(response.comments);
      
  //     setCommentContent("");
  //      await callback();
  //   }
  //   setLoading(false);
  // }

let {mutate:createComment,isPending}=useMutation({
  mutationKey:['create-comment'],
  mutationFn:()=>createCommentApi(commentContent,post.id),
  onSuccess: async(data)=>{
     setCommentContent("");
    await queryClient.invalidateQueries(['posts'])
  },
  onError:(err)=>{
    console.log(err);
    
  },
})

  async function getPostComments() {
    const response =await getPostCommentsApi(post.id);
    setComment(response.comments)
  }
  return (
    <>
          {isUpdating?<CreatePost callback={callback} post={post} isUpdating={isUpdating} setIsUpdating={setIsUpdating} />:

      <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 overflow-hidden ">
        <div className="w-full h-16  items-center flex justify-between ">
          <CardHeader
            photo={post.user.photo}
            name={post.user.name}
            date={post.createdAt}
          />
          {/* svg */}
            {userData._id===post.user._id&&
                <>
                 
         <DropDownAction setIsUpdating={setIsUpdating} isUpdating={isUpdating} />

        </>
}
        </div>
        <CardBody body={post.body} image={post.image} />

        <CardFooter postId={post.id} commentsNumber={post.comments.length} />
        <div  className="flex gap-2 mb-2">
          <Input
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            variant="bordered"
            placeholder="comment..."
          />
          <Button
          onPress={createComment}
            isLoading={isPending}
            type="submit"
            disabled={commentContent.length < 2}
            color="primary"
          >
            Add comment
          </Button>
        </div>

        {post.comments.length > 0 &&
          
          post.comments.slice(0, commentLimit)
            .map((comment) => <Comment callback={ getPostComments} postUserId={post.user._id} comment={comment} key={comment._id} />)}
      </div>}
    </>
  );
}
