import { RoomType } from "../db/modeles/roomCategory.js";

export type roomCategoryDTO = {
    hotelId: number;
    price: number;
    roomType : RoomType;
    roomCount: number;
}