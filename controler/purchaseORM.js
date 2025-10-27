import prisma from "../database/databaseORM.js";

export const postPurchase = async (req, res) => {
    try {
        const {articleID, quantity, clientID} = req.body;
        await prisma.purchase.create({
            data: {
                quantity,
                client: {
                    connect: {
                        id: clientID
                    }
                },
                product: {
                    connect: {
                        id: articleID
                    }
                }

            }
        })
        res.sendStatus(201);
    } catch (e) {
        console.error(e);
        res.sendStatus(500);
    }
};

export const purchaseWithRegistration = async (req, res) => {
    try {
        const {client, purchase} = req.body;
        const {name, firstname, address, email, password} = client;
        await prisma.purchase.create({
            data: {
                quantity: purchase.quantity,
                client: {
                    create: {
                        name,
                        firstname,
                        address,
                        email,
                        password
                    }
                },
                product : {
                    connect: {
                        id: purchase.articleID
                    }
                }
            }
        });
        res.sendStatus(201);
    } catch (e) {
        console.error(e);
        res.sendStatus(500);
    }
};