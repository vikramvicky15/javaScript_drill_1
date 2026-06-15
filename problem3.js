import { data } from "./inventory.js";

export function getFullNames(data) {
    let names = [];

    for (let i = 0; i < data.data.length; i++) {
        let employee = data.data[i];

        names.push(
            employee.name[1] + " " + employee.name[0]
        );
    }

    return names;
}

