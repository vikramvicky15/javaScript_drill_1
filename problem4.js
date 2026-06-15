import { users } from "./inventory.js";

export function groupByLanguage(users){
    let result = {};
    for(let user in users){
        let desgnation = users[user].desgination;
        let language;
        if(users[user].desgination.includes("Javascript")){
            language = "Javascript";
        }else if (users[user].desgination.includes("Python")){
            language = 'Python';
        }else if (users[user].desgination.includes("Golang")){
            language = "Golang";
        }

        if(!result[language]){
            result[language] = [];
        }
        result[language].push(user);
    }
    return result;
}

