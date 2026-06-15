import { arrayOfObjects } from "./inventory.js";

export function getIndividualDetails(data){
    let details = [];
    for (let i = 0; i < data.length; i++) {
        details.push({'City' : data[i].city,
        'Country' : data[i].country});
    }
    return details;
}

