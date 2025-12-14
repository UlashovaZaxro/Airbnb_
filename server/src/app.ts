import { rateLimit } from 'express-rate-limit';
import express from "express";
import listingsRouter from './routes/listings.routes.ts';
import compression from 'compression';

const app = express()

const limiter = rateLimit({
	windowMs:  60 * 1000, 
	limit: 10, 
	standardHeaders: 'draft-8', 
	legacyHeaders: false, 
	ipv6Subnet: 56, 
    message: {
        success: false,
        code: 429,
        error: "TOO_MANY_REQUESTS",
        message: "Too many requests from this IP, please try again after a minute"
    }
})

app.use(compression())
app.use('/listings', limiter, listingsRouter)


export default app