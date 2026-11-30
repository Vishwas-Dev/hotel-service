import { logger } from "../config/logger.config.js";
import { Hotel } from "../db/modeles/hotel.js";
// import type { hotelUserDTO, updateHotelUserDTO } from "../dto/hotel.dto.js";
import { NotFoundError } from "../utilis/error/app.error.js";
import baseRepository from "./base.repository.js";

// export async function createHotel(hotelData: hotelUserDTO) {
//     const hotel = await Hotel.create({
//         name: hotelData.name,
//         address: hotelData.address,
//         location: hotelData.location,
//         rating: hotelData.rating,
//         ratingCount: hotelData.ratingCount

//     });
//     logger.info(`Hotel Created: ${hotel.id}`);
//     return hotel;
// }

// export async function getHotelById(id: number) {
//     const hotel = await Hotel.findByPk(id);

//     if (!hotel) {
//         logger.error(`hotel not found ${id}`)
//         throw new NotFoundError(`hotel with ${id} not found`);
//     }
//     logger.info(`Hotel Found: ${hotel.id}`);
//     return hotel;
// }

// export async function getAllHotels() {
//     const hotels = await Hotel.findAll({
//         where: {
//             deletedAt: null,
//         }
//     });
//     logger.info(`Hotels Found: ${hotels.length}`);
//     return hotels;
// }

// export async function softDeleteHotel(id: number) {
//     const hotel = await Hotel.findByPk(id);
//     if (!hotel) {
//         logger.error(`hotel not found ${id}`)
//         throw new NotFoundError(`hotel with ${id} not found`);
//     }

//     hotel.deletedAt = new Date();
//     hotel.save(); // save to db
//     logger.info(`hotel soft deleted ${hotel.id}`)
//     return true;


// }

// export async function updateHotel(id: number, hotelData: updateHotelUserDTO) {
//     const hotel = await Hotel.findByPk(id);
//     if (!hotel) {
//         logger.error(`hotel not found ${id}`)
//         throw new NotFoundError(`hotel with ${id} not found`);
//     }

//     await hotel.update({

//         name: hotelData.name,
//         address: hotelData.address,
//         location: hotelData.location
//     },
//         {
//             where: {
//                 id: id
//             }
//         })
//     logger.info(`hotel  updated ${hotel.id}`)
//     return true;


// }

export class HotelRepository extends baseRepository<Hotel> {
    constructor() {
        super(Hotel);
    }

    async findAll() {
        const hotels = await this.model.findAll({
            where: {
                deletedAt: null
            }
        });

        if (!hotels) {
            logger.error(`No hotels found`);
            throw new NotFoundError(`No hotels found`);
        }

        logger.info(`Hotels found: ${hotels.length}`);
        return hotels;
    }

     async softDelete(id: number) {
        const hotel = await Hotel.findByPk(id);

        if(!hotel) {
            logger.error(`Hotel not found: ${id}`);
            throw new NotFoundError(`Hotel with id ${id} not found`);
        }

        hotel.deletedAt = new Date();
        await hotel.save(); // Save the changes to the database
        logger.info(`Hotel soft deleted: ${hotel.id}`);
        return true;
    }



}