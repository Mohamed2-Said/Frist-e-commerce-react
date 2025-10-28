import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { getUserPostsApi } from "../Services/userServices";
import DropDownAction from "../Components/DropDownAction";
import { Input, Button } from "@heroui/react";
import Comment from "../Components/Comment";
import CardHeader from "../Components/Card/CardHeader";
import CardBody from "../Components/Card/CardBody";
import CardFooter from "../Components/Card/CardFooter";
import { useQuery } from "@tanstack/react-query";
import { getAllPostsApi } from "../Services/postServices";
import LoadingScreen from "../Components/LoadingScreen";
import CreatePost from "../Components/CreatePost";
import PostCard from "../Components/PostCard";
import useGet from "../Hooks/useGet";


// export default function ProfilePage() {
//   const { uploadProfileData, userData } = useContext(AuthContext);
//   const [posts, setPosts] = useState([]);
//   const [commentContent, setCommentContent] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [commentLimit, setCommentLimit] = useState(3);
//   const [isUpdating, setIsUpdating] = useState(false);

//   useEffect(() => {
//     if (userData) {
//       getUserPosts();
//     }
//   }, [userData]);

//   async function getUserPosts() {
//     const res = await getUserPostsApi(userData._id);
//     if (res.message) setPosts(res.posts);
//   }

//   function handleChange(e) {
//     const file = e.target.files[0];
//     if (file) uploadProfileData(file);
//   }

//   async function createComment(e, postId) {
//     e.preventDefault();
//     setLoading(true);

    
//     try {
//       const res = await fetch(`https://linked-posts.routemisr.com/posts/${postId}/comment`, {
//         method: "POST",
//         headers: {
//           token: localStorage.getItem("token"),
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ body: commentContent }),
//       });
//       const data = await res.json();
//       if (data.message) {
//         setCommentContent("");
//         getUserPosts(); 
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="p-4">
      
//       <div className="flex justify-between items-center bg-white p-4 rounded shadow mb-4">
//         <h2 className="text-xl font-bold">Profile</h2>
//         <input type="file" accept="image/*" onChange={handleChange} className="hidden" id="fileInput" />
//         <label htmlFor="fileInput" className="cursor-pointer hover:text-blue-700">
//           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
//             <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
//           </svg>
//         </label>
//       </div>

      
//       {posts.map((post) => (
//         <div key={post._id} className="bg-white w-full rounded-md shadow-md py-3 px-3 my-5 overflow-hidden">
//           <div className="flex justify-between items-center h-16">
//             <CardHeader photo={userData.photo} name={userData.name} date={post.createdAt} />
//             {userData._id === post.user._id && (
//               <DropDownAction setIsUpdating={setIsUpdating} isUpdating={isUpdating} />
//             )}
//           </div>

//           <CardBody body={post.body} image={post.image} />

//           <CardFooter postId={post._id} commentsNumber={post.comments?.length || 0} />

//           <form onSubmit={(e) => createComment(e, post._id)} className="flex gap-2 mb-2">
//             <Input value={commentContent} onChange={(e) => setCommentContent(e.target.value)} variant="bordered" placeholder="comment..." />
//             <Button isLoading={loading} type="submit" disabled={commentContent.length < 2} color="primary">
//               Add comment
//             </Button>
//           </form>

//           {post.comments?.length > 0 &&
//             post.comments.slice(0, commentLimit).map((comment) => (
//               <Comment key={comment._id} comment={comment} postUserId={userData._id} callback={getUserPosts} />
//             ))}
//         </div>
//       ))}
//     </div>
//   );
// }


// import { useContext, useEffect, useState } from "react";
// import { AuthContext } from "../Context/AuthContext";
// import { getUserPostsApi } from "../Services/userServices";
// import DropDownAction from "../Components/DropDownAction";
// import { Input, Button } from "@heroui/react";
// import Comment from "../Components/Comment";
// import CardHeader from "../Components/Card/CardHeader";
// import CardBody from "../Components/Card/CardBody";
// import CardFooter from "../Components/Card/CardFooter";

export default function ProfilePage() {
  // const { uploadProfileData, userData } = useContext(AuthContext);
  // const [posts, setPosts] = useState([]);
  // const [commentContent, setCommentContent] = useState("");
  // const [loading, setLoading] = useState(false);
  // const [commentLimit, setCommentLimit] = useState(3);
  // const [isUpdating, setIsUpdating] = useState(false);

  // useEffect(() => {
  //   if (userData) getUserPosts();
  // }, [userData]);

  // async function getUserPosts() {
  //   try {
  //     const res = await getUserPostsApi(userData._id);
  //     if (res.message) setPosts(res.posts);
  //   } catch (err) {
  //     console.log("Failed to fetch posts:", err);
  //   }
  // }

  // function handleChange(e) {
  //   const file = e.target.files[0];
  //   if (file) uploadProfileData(file);
  // }

  // async function createComment(e, postId) {
  //   e.preventDefault();
  //   if (!commentContent.trim()) return;

  //   setLoading(true);
  //   try {
  //     const res = await fetch(`https://linked-posts.routemisr.com/posts/${postId}/comment`, {
  //       method: "POST",
  //       headers: {
  //         token: localStorage.getItem("token"),
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ body: commentContent }),
  //     });
  //     const data = await res.json();
  //     if (data.message) {
  //       setCommentContent("");
  //       getUserPosts();
  //     } else {
  //       console.log("Failed to add comment:", data);
  //     }
  //   } catch (err) {
  //     console.log(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // }

  // return (
  //   <div className="p-4">
  //     <div className="flex justify-between items-center bg-white p-4 rounded shadow mb-4">
  //       <h2 className="text-xl font-bold">Profile</h2>
  //       <input type="file" accept="image/*" onChange={handleChange} className="hidden" id="fileInput" />
  //       <label htmlFor="fileInput" className="cursor-pointer hover:text-blue-700">
  //         {/* SVG أيقونة */}
  //       </label>
  //     </div>

  //     {posts.map((post) => (
  //       <div key={post._id} className="bg-white w-full rounded-md shadow-md py-3 px-3 my-5 overflow-hidden">
  //         <div className="flex justify-between items-center h-16">
  //           <CardHeader photo={userData.photo} name={userData.name} date={post.createdAt} />
  //           {userData._id === post.user._id && (
  //             <DropDownAction setIsUpdating={setIsUpdating} isUpdating={isUpdating} callback={getUserPosts} postId={post._id} />
  //           )}
  //         </div>

  //         <CardBody body={post.body} image={post.image} />

  //         <CardFooter postId={post._id} commentsNumber={post.comments?.length || 0} />

  //         <form onSubmit={(e) => createComment(e, post._id)} className="flex gap-2 mb-2">
  //           <Input value={commentContent} onChange={(e) => setCommentContent(e.target.value)} variant="bordered" placeholder="comment..." />
  //           <Button isLoading={loading} type="submit" disabled={commentContent.length < 2} color="primary">
  //             Add comment
  //           </Button>
  //         </form>

  //         {post.comments?.length > 0 &&
  //           post.comments.slice(0, commentLimit).map((comment) => (
  //             <Comment
  //               key={comment._id}
  //               comment={comment}
  //               postUserId={userData._id}
  //               callback={getUserPosts} 
  //             />
  //           ))}
  //       </div>
  //     ))}
  //   </div>
  // );



// let products= useGet('https://ecommerce.routemisr.com/api/v1/products')

// console.log(products);

const[counter,setCounter]=useState(0);
const[counter2,setCounter2]=useState(0);

//const[isEven,setIsEven]=useState(null);



// useEffect(()=>{
//   setIsEven(counter %2==0)
// },[counter])

// function isEven() {
//   return counter %2==0
// }

// const isEven=useMemo(()=>{
//    return  counter %2==0
// },[counter])

let  renders=useRef(0);

 useEffect(()=>{
  renders.current++;
 })

  return<>
  <div className="text-center">
    <h1 className="text-3xl">Profile</h1>

    <div className="grid grid-cols-3">
      <div className="p-4">
        <h2>
          counter:{counter}
        </h2>
       <Button onPress={()=>setCounter(counter+1)}>Increase</Button>

             {/* <h2 className="py-3">{isEven?'even':'odd'}</h2> */}
      </div>
      <div className="py-4">num of ren : {renders.current}</div>
      <div className="p-4">
        <h2>
          counter2:{counter2}
        </h2>
       <Button onPress={()=>setCounter2(counter2+1)}>Increase</Button>
      </div>
    </div>
  </div>
  
  </>


}

