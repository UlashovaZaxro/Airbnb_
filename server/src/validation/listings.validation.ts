import z from 'zod';

export const listingSchema = z.object({
    minPrice: z.string().optional(),
    maxPrice: z.string().optional(),
    bedrooms: z.string().optional(),
    bathrooms: z.string().optional(),
    type: z.enum(['APARTMENT', 'HOUSE']).optional(),
    amenities: z.string().optional(),
});

export type ListingQueryParams = z.infer<typeof listingSchema>;

