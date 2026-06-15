import { arrayOfObjects } from "./inventory.js";

export function getPeopleAge25(data) {
    let age_25 = [];
    for (let i = 0; i < data.length; i++) {
        if (data[i].age === 25) {
                age_25.push([`Name: ${data[i].name}`,`Email : ${data[i].email}`]);
        }
    }
    return age_25;
}

