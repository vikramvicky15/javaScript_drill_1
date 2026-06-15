import { users } from "./inventory.js";

export function usersWithMasters(users){
    let result = [];
    for(let user in users){
        if(users[user].qualification === "Masters"){
            result.push(user);
        }
    }
    return result;
}

