import { data } from "./inventory.js";

export function averageSalaryByRole(data) {
    let roles = {};
    for (let i = 0; i < data.data.length; i++) {
        let employee = data.data[i];
        let role = employee.hr[0];
        let salary = employee.hr[1]
            .replace("$", "")
            .replace(/,/g, "");

        salary = Number(salary);

        if (!roles[role]) {
            roles[role] = {
                total: 0,
                count: 0
            };
        }

        roles[role].total += salary;
        roles[role].count++;
    }

    let averages = {};

    for (let role in roles) {
        averages[role] =
            roles[role].total / roles[role].count;
    }

    return averages;
}

