// import React, { useEffect, useState } from "react";
import {Button} from "@heroui/react";
import PostCard from "../Components/PostCard";
import { getAllPostsApi } from "../Services/postServices";
// import { get } from "react-hook-form";
import LoadingScreen from "../Components/LoadingScreen";
import CreatePost from "../Components/CreatePost";
import { useQuery } from "@tanstack/react-query";

export default function FeedPage() {
// const [posts,setPosts]=useState([])
// const [loading,setLoading]=useState(true)



// async function getAllPosts() {
//    const response= await getAllPostsApi();
//   setPosts(response.posts)
//   setLoading(false);
// }
//   useEffect(()=>{
//      getAllPosts()
//   },[])



const {data:posts,isLoading,isFetching,isError,error,refetch}=useQuery({
queryKey:['posts'],
queryFn: getAllPostsApi,
select:(data)=>data?.data.posts ,
retry:0,
refetchOnMount:false,
refetchOnWindowFocus:false,
// gcTime:5000,
// staleTime:3000,
// refetchInterval:3000,

})

  console.log(posts);
  
  return<>
{/*     
    <h2>load:{""+isLoading}</h2>
    <h2>fetch:{""+isFetching}</h2>
    <h2>ERROR:{""+isError}</h2>
     */}

     {/* <div className="w-4/6 mx-auto">

        <CreatePost callback={getAllPosts}/>
    {loading?  <LoadingScreen/> : posts.map((post)=> 
    <PostCard key={post.id} post={post} commentLimit={1} callback={getAllPosts}  />)}
     
</div> */}
<div className="w-2xl mx-auto">
 <CreatePost callback={refetch}/>
{isLoading?  <LoadingScreen/> : isError?<div>
   <h2>{error.message}</h2>
   <Button onPress={refetch}>retry</Button>
</div>:

posts?.map((post)=> 
    <PostCard key={post.id} post={post} commentLimit={1} callback={refetch}   />)}

</div>


  </>
}
