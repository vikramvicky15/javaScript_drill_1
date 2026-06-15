import { data } from "./inventory.js";

export function groupByRole(data){
    let result = {};

    for (let i = 0; i < data.data.length; i++) {
        let employee = data.data[i];

        let role = employee.hr[0];
        let fullName = employee.name[0] + " " + employee.name[1];

        if (!result[role]) {
            result[role] = [];
        }

        result[role].push(fullName);
    }

    return result;
}
console.log(groupByRole(data));