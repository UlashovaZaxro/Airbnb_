import prisma from "../utils/prismaConfig.ts"
import redis from "../utils/redisConfig.ts";

export const dbQuery = async (data, casheKey) => {
    const filters = {};

    if (data.minPrice || data.maxPrice) {
        filters.price = {}
        if (data.minPrice) {
            filters.price.gte = data.minPrice
        }
        if (data.maxPrice) {
            filters.price.lte = data.maxPrice
        }
    }
    if (data.bedrooms) {
        filters.bedrooms = data.bedrooms
    }

    if(data.tye) {
        filters.type = data.type
    }
    
    if(data.amenities && data.amenities.length > 0) {
        filters.amenities = {
            hasEvery: data.amenities
        }
    }

    const [count, listings] = await prisma.$transaction([
        prisma.listing.count({ where: filters }),
        prisma.listing.findMany({
            where: filters
        })
    ])

    await redis.set(casheKey, JSON.stringify({ count, listings }), {
        EX: 60
    });

    return [count, listings];
}
