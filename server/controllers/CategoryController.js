const messages = require("../messages");
const { getAllCategories, createCategory, updateCategory, deleteCategory } = require("../models/CategoryModel");

const getCategories = async (req, res) => {
    try {
        const categories = await getAllCategories();

        res.status(200).json({
            success: true,
            message: messages.CATEGORY.FETCH_SUCCESS,
            categories
        });
    } catch (error) {
        console.error("Get categories error:", error.message);

        res.status(500).json({
            success: false,
            message: messages.CATEGORY.FETCH_ERROR
        });
    }
};

const addCategory = async (req, res) => {
    try {
        const { name, slug, description, image } = req.body;

        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: messages.COMMON.INVALID_REQUEST
            });
        }

        const result = await createCategory(
            name,
            slug,
            description || null,
            image || null
        );

        res.status(201).json({
            success: true,
            message: messages.CATEGORY.CREATE_SUCCESS,
            categoryId: result.insertId
        });
    } catch (error) {
        console.error("Create category error:", error.message);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: messages.CATEGORY.ALREADY_EXISTS
            });
        }

        res.status(500).json({
            success: false,
            message: messages.CATEGORY.CREATE_ERROR
        });
    }
};


const editCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, slug, description, image } = req.body;

        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: messages.COMMON.INVALID_REQUEST
            });
        }

        const result = await updateCategory(
            id,
            name,
            slug,
            description || null,
            image || null
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: messages.CATEGORY.NOT_FOUND
            });
        }

        res.status(200).json({
            success: true,
            message: messages.CATEGORY.UPDATE_SUCCESS
        });
    } catch (error) {
        console.error("Update category error:", error.message);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: messages.CATEGORY.ALREADY_EXISTS
            });
        }

        res.status(500).json({
            success: false,
            message: messages.CATEGORY.UPDATE_ERROR
        });
    }
};

const removeCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await deleteCategory(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: messages.CATEGORY.NOT_FOUND
            });
        }

        res.status(200).json({
            success: true,
            message: messages.CATEGORY.DELETE_SUCCESS
        });
    } catch (error) {
        console.error("Delete category error:", error.message);

        res.status(500).json({
            success: false,
            message: messages.CATEGORY.DELETE_ERROR
        });
    }
};

module.exports = {
    getCategories,
    addCategory,
    editCategory,
    removeCategory
};