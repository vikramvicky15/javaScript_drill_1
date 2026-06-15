import { arrayOfObjects } from "./inventory.js";

export function getEmails(data) {
    let emails = [];

    for (let i = 0; i < data.length; i++) {
        emails.push(data[i].email);
    }

    return emails;
}

