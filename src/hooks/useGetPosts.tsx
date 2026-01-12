import axios from "axios"
import {useQuery} from "@tanstack/react-query"

const fetchPosts=async ()=>{
  const result=await axios.get("http://localhost:5005/posts")
  console.log("get posts runing")
  return result.data
}

const useGetPosts = () => {
  const query=useQuery({queryKey:["posts"],queryFn:fetchPosts})
  return query
 
  
}

export default useGetPosts