import { inventory } from "./inventory.js";

export function getCarInformation(inventory , id){
    for(let i = 0; i < inventory.length; i++){
        if(inventory[i].id === id){
            return `Car ${inventory[i].id} is a ${inventory[i].car_year} ${inventory[i].car_make} ${inventory[i].car_model}`
        }
    }
    return "Car not found";
}

