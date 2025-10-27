export const readProduct = async (SQLClient, {id}) => {
    const {rows} = await SQLClient.query("SELECT * FROM product WHERE id = $1", [id]);
    return rows[0];
};

export const createProduct=async (SQLClient, {name, price}) => {
     await SQLClient.query("INSERT INTO product (name, price) VALUES ($1, $2) RETURNING *", [name, price]);
};

export const deleteProduct=async (SQLClient, {id}) => {
    const {row} = await SQLClient.query("DELETE FROM product WHERE id=$1", [id])
};


export const updateProduct = async(SQLClient, {name, price, id}) => {
    await SQLClient.query("UPDATE product SET name = $1, price = $2 WHERE id = $3", [name, price, id])
};