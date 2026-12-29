import { base } from "motion/react-client";
import { getUserToken } from "./session";
import { authorizationCodeRequest } from "better-auth";
import { redirect } from "next/navigation";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;


export const authHeaders = async()=>{
  const token = await getUserToken()

  const headers = {
    authorization : `Bearer ${token}`
  }

  return token ? headers : {};
}

export const serverFetch = async(path)=>{
  const res = await fetch(`${baseUrl}${path}`)
  return res.json()
}


export const protectedFetch = async(path)=>{
  const res = await fetch(`${baseUrl}${path}` , {

   headers : await authHeaders()

  })
  
  
  return handleStatusCode(res);
}


export const ServerMutation = async (path, data , method = "POST") => {
  const res = await fetch(`${baseUrl}${path}`, {
    method: method,
    headers: {
      "Content-Type": "application/json",
      ...await authHeaders()
    },
    body: JSON.stringify(data),
  });


  // console.log("res Status", res.status)

 

  return handleStatusCode(res);
};


const handleStatusCode = res =>{

   if(res.status === 401){
    redirect("/unauthorized")
  }

  if(res.status == 403) {
    redirect("/forbidden")
  }

  return res.json()

}