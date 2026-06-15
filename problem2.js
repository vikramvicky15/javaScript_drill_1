import { arrayOfObjects } from "./inventory.js";

export function getHobbiesByAge(data, age) {
    let hobbies = [];
    for (let i = 0; i < data.length; i++) {
        if (data[i].age === age) {
            hobbies.push(data[i].hobbies);
        }
    }
    return hobbies;
}

