const db = require("../config/db");

const getAllCategories = async () => {
    const [categories] = await db.query(
        "SELECT * FROM categories ORDER BY id DESC"
    );

    return categories;
};

const createCategory = async (name, slug, description, image) => {
    const [result] = await db.query(
        `INSERT INTO categories (name, slug, description, image)
         VALUES (?, ?, ?, ?)`,
        [name, slug, description, image]
    );

    return result;
};

const updateCategory = async (id, name, slug, description, image) => {
    const [result] = await db.query(
        `UPDATE categories
         SET name = ?, slug = ?, description = ?, image = ?
         WHERE id = ?`,
        [name, slug, description, image, id]
    );

    return result;
};

const deleteCategory = async (id) => {
    const [result] = await db.query(
        "DELETE FROM categories WHERE id = ?",
        [id]
    );

    return result;
};

module.exports = {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory
};