"use server"

import { ServerMutation } from "../core/server"

export const createSubscriptions = async(subInfo)=>{
    return ServerMutation("/api/subscriptions" , subInfo)
}