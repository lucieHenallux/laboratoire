import {readClientByEmail} from "./client.js";
import {readManager} from "./manager.js";
import argon2 from "argon2";

export const readPerson = async (clientSQL, {email, password}) => {
    const responses = await Promise.all([
        readClientByEmail(clientSQL, {email}),
        readManager(clientSQL, {email})
    ]);
    const pepper="cecinestpasunpepper";

    if (responses[0]) {
        return (await argon2.verify(responses[0].password, password + pepper)) ?
            {id: responses[0].id, status: "client"} :
            {id: null, status: null};
    } else if (responses[1]) {
        return (await argon2.verify(responses[1].password, "password" )) ?
            {id: responses[1].id, status: "manager"} :
            {id: null, status: null};
    } else {
        return {id: null, status: null};
    }
};