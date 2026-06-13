import { inventory } from "./inventory.js";

export function getBmwAndAudiCars(inventory) {
    let BmwAndAudi = [];

    for (let i = 0; i < inventory.length; i++) {
        if (
            inventory[i].car_make === "BMW" ||
            inventory[i].car_make === "Audi"
        ) {
            BmwAndAudi.push(inventory[i]);
        }
    }

    return BmwAndAudi;
}

