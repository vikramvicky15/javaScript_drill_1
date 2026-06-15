import { arrayOfObjects } from "./inventory.js";

export function getFirstHobbies(data) {
    let hobbies = [];
    for (let i = 0; i < data.length; i++) {
        hobbies.push(data[i].hobbies[0]);
    }

    return hobbies;
}

