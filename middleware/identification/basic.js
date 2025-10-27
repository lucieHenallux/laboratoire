import {pool} from '../../database/database.js';
import {readPerson} from '../../model/person.js';

export const authbasic=async (req, res, next) => {
    const authHeader=req.get('authorization');

    if(authHeader?.includes('Basic')){
        const authHeaderWithoutBasic=authHeader.split(' ')[1];
        const authHeaderDecode=Buffer.from(authHeaderWithoutBasic, 'base64').toString('utf-8');
        const [email, password]= authHeaderDecode.split(':');
        const person = await readPerson(pool, {email, password});
        if(person.id){
            req.session=person;
            next();
        }else{
           res.status(401);
        }
    }else{
         res.status(401).send('No basic authorization given');
    }
}
