import type { Request, Response } from "express";
import { ListingQueryParams, listingSchema } from "../validation/listings.validation.ts";
import { dbQuery } from "../services/listing.services.ts";
import redis from "../utils/redisConfig.ts";


const toNum = (value: string | undefined): number | undefined => {
    return value ? parseInt(value) : undefined;
};

export const getListings = async (req: Request, res: Response) => {
    const query = req.query;

    const result = listingSchema.safeParse(query);
    if (!result.success) {
        return res.status(400).json({ message: "Invalid query parameters" });
    }

    const filters: ListingQueryParams = result.data;

    const filteredListings = {
        minPrice: toNum(filters.minPrice),
        maxPrice: toNum(filters.maxPrice),
        bedrooms: toNum(filters.bedrooms),
        bathrooms: toNum(filters.bathrooms),
        type: filters.type,
        amenities: filters.amenities ? filters.amenities.split(",") : [],
    };

    const casheKey = JSON.stringify(filteredListings);
    const cachedData = await redis.get(casheKey);
    if (cachedData) {
        const parsedData = JSON.parse(cachedData);
        return res.json({source: "redis", count: parsedData.count, message: "Listings fetched successfully", listings: parsedData.listings });
    }
    const [count, listings] = await dbQuery(filteredListings, casheKey);

    res.json({source: "DB", count, message: "Listings fetched successfully", listings });
};
