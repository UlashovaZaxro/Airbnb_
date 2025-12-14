import prisma from "./prismaConfig.ts";
import { faker } from '@faker-js/faker';

const getRandomAmenities = () => {
    const amenities = [
        'POOL',
        'GYM',
        'PARKING',
        'AIR_CONDITIONING',
        'HEATING',
        'WIFI',
        'LAUNDRY',
        'PET_FRIENDLY',
        'BALCONY'
    ];

    const shuffledAmenities = faker.helpers.shuffle(amenities);
    const randomCount = faker.number.int({ min: 2, max: amenities.length });
    return shuffledAmenities.slice(0, randomCount);
}



async function seed() {
    await prisma.listing.deleteMany();

    const listings = Array.from({ length: 200 }).map((_, index) => ({
        title: faker.lorem.words(3),
        description: faker.lorem.paragraph(),
        image: faker.image.urlLoremFlickr({category: "house"}),
        price: faker.number.int({min: 200, max: 5000}),
        bedrooms: faker.number.int({min: 1, max: 15}),
        bathrooms: faker.number.int({min: 1, max: 7}),
        type: faker.helpers.arrayElement(['APARTMENT', 'HOUSE']),
        amenities: getRandomAmenities()
    }))

    await prisma.listing.createMany({
        data: listings
    })

}


seed().catch((error) => {
    console.log(error);
    
}).finally(async () => {
    await prisma.$disconnect()
})

