'use server'

import { ServerMutation } from "../core/server"

export const createCompany = async(newCompanyData)=>{
    return ServerMutation('/api/companies' , newCompanyData)
}

// import { base } from "motion/react-client"

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

// export const createCompany = async(newCompanyData)=>{

//     const res = await fetch(`${baseUrl}/api/companies` , {

//         method: 'POST',
//         headers: {
//             "content-type" : "application/json "
//         },

//         body: JSON.stringify(newCompanyData)


//     })

//     return res.json()

// }


