import { hotelUserDTO, updateHotelUserDTO } from "../dto/hotel.dto.js";
import { HotelRepository } from "../repositories/hotel.repository.js";
// import { createHotel, getAllHotels, getHotelById, softDeleteHotel, updateHotel } from "../repositories/hotel.repository.js";


const hotelRepository = new HotelRepository();


export async function createHotelService(hotelData: hotelUserDTO) {
    const hotel = await hotelRepository.create(hotelData);
    return hotel;
}


export async function getHotelByIdService(id: number) {
    const hotel = await hotelRepository.findById(id);
   
    return hotel;
}

export async function getAllHotelsService() {
    const hotel = await hotelRepository.findAll();

    return hotel;
}
export async function deleteHotelsService(id: number) {
    const hotel = await hotelRepository.softDelete(id);
    return hotel;
}
export async function updateHotelsService(id: number, hotelData: updateHotelUserDTO ) {
    const hotel = await hotelRepository.update(id, hotelData);
    return hotel;
}

