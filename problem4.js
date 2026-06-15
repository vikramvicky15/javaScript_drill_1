import { arrayOfObjects } from "./inventory.js";

export function getPersonInfo(data) {
    let name = data[3].name;
    let city  = data[3].city;

    return `Name : ${name}
City : ${city}`;
}

