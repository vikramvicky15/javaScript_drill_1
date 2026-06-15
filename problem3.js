import { arrayOfObjects } from "./inventory.js";

export function getAustralianStudents(data) {
    let result = [];
    for (let i = 0; i < data.length; i++) {
        if (
            data[i].isStudent === true &&
            data[i].country === "Australia"
        ) {
            result.push(data[i].name);
        }
    }
    return result;
}

