import { inventory } from "./inventory.js";

export function getLastCar(inventory){
    let inventoryLength = inventory.length;
    return `Last car is a ${inventory[inventoryLength-1].car_make} ${inventory[inventoryLength-1].car_model}`;
}

