const db = require("../config/db");

const getAllProducts = async () => {
const [products] = await db.query(
"SELECT p.*, c.name AS category_name FROM products p INNER JOIN categories c ON p.category_id = c.id ORDER BY p.id DESC"
);

return products;

};


const createProduct = async (category_id, name, slug, description, price, discount_price, stock, sku, image) => {
const [result] = await db.query(
`INSERT INTO products
        (category_id, name, slug, description, price, discount_price, stock, sku, image)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
[category_id, name, slug, description, price, discount_price, stock, sku, image]
);

return result;

};


const updateProduct = async (
id,
category_id,
name,
slug,
description,
price,
discount_price,
stock,
sku,
image
) => {
const [result] = await db.query(
`UPDATE products
        SET category_id = ?,
            name = ?,
            slug = ?,
            description = ?,
            price = ?,
            discount_price = ?,
            stock = ?,
            sku = ?,
            image = ?
        WHERE id = ?`,
[
category_id,
name,
slug,
description,
price,
discount_price,
stock,
sku,
image,
id
]
);

return result;

};

const deleteProduct = async (id) => {
    const [result] = await db.query(
        "DELETE FROM products WHERE id = ?",
        [id]
    );

    return result;
};



module.exports = {
getAllProducts,
createProduct,
updateProduct,
deleteProduct
};
