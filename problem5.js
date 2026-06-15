import { arrayOfObjects } from "./inventory.js";

export function getAges(data){
    let ages = [];
    for (let i = 0; i < data.length; i++) {
        ages.push(data[i].age);
    }
    return ages;
}
