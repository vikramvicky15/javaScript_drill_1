import { users } from "./inventory.js";

export function getInterests(users,interest){
    let interests = [];
    for(let user in users){
        if(users[user].interests[0].includes(interest)){
            interests.push(user);
        }
    }
    return interests;
}

