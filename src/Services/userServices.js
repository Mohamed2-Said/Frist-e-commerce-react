import axios from "axios";

export async function uploadProfilePhotoApi(formData) {
   try {
     const {data}=await axios.put('https://linked-posts.routemisr.com/users/upload-photo',formData,{
        headers:{
            token:localStorage.getItem('token')
        }
    })
    console.log(data);
    return data;
    
   } catch (err) {
    console.log(err);
    
   }
}

export async function getUserPostsApi(userId) {
   try {
     const {data}=await axios.get('https://linked-posts.routemisr.com/users/'+userId+'/posts',{
        headers:{
            token:localStorage.getItem('token')
        }
    })
    console.log(data);
    return data;
    
   } catch (err) {
    console.log(err);
    
   }
}
