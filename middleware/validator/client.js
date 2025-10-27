import vine from '@vinejs/vine';

const clientSchema = vine.object({
    name:vine.string().trim(),
    firstname: vine.string().trim(),
    address:vine.string().trim(),
    email: vine.string().email().trim(),
    password: vine.string()
});

const loginSchema = vine.object({
    email: vine.string().email(),
    password: vine.string()
});


const updateSchema = vine.object({
    name: vine.string().trim().optional(),
    firstname: vine.string().trim().optional(),
    address: vine.string().trim().optional(),
    password: vine.string().optional()
});


export const
    client = vine.compile(clientSchema),
    login = vine.compile(loginSchema),
    update = vine.compile(updateSchema);

