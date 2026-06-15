import { users } from "./inventory.js";

export function getStayingInGermany(users,country){
    let result = [];
    for(let user in users){
        if(users[user].nationality === country){
            result.push(user);
        }
    }
    return result;
}

