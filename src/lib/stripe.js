import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID = {
   "seeker_pro" : "price_1UrI6iLa3y4MvDQaMeMF9FHW",
   "seeker_Premium" : "price_1UrJXyLa3y4MvDQa05v3DpdZ",
   "recruiter_growth" : "price_1UrJYyLa3y4MvDQaF3oKigxC",
   "recruiter_enterprise" : "price_1UrJZzLa3y4MvDQaPxLTalrH",
}