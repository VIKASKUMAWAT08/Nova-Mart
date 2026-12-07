const messages = require("../messages");
const { getAllProducts, createProduct, updateProduct, deleteProduct } = require("../models/ProductModel");

const getProducts = async (req, res) => {
    try {
        const products = await getAllProducts();

        res.status(200).json({
            success: true,
            message: messages.PRODUCT.FETCH_SUCCESS,
            products
        });
    } catch (error) {
        console.error("Get products error:", error);

        res.status(500).json({
            success: false,
            message: messages.PRODUCT.FETCH_ERROR
        });
    }
};


const addProduct = async (req, res) => {
    try {
        const {
            category_id,
            name,
            slug,
            description,
            price,
            discount_price,
            stock,
            sku,
            image
        } = req.body;

        if (!category_id || !name || !slug || price === undefined || price === null) {
            return res.status(400).json({
                success: false,
                message: messages.COMMON.INVALID_REQUEST
            });
        }

        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                success: false,
                message: "Price must be a valid non-negative number"
            });
        }

        const result = await createProduct(
            category_id,
            name,
            slug,
            description || null,
            Number(price),
            discount_price === "" || discount_price === undefined || discount_price === null
                ? null
                : Number(discount_price),
            stock === undefined || stock === null || stock === ""
                ? 0
                : Number(stock),
            sku || null,
            image || null
        );

        res.status(201).json({
            success: true,
            message: messages.PRODUCT.CREATE_SUCCESS,
            productId: result.insertId
        });
    } catch (error) {
        console.error("Create product error:", error.message);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "Product slug or SKU already exists"
            });
        }

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                success: false,
                message: "Selected category does not exist"
            });
        }

        res.status(500).json({
            success: false,
            message: messages.PRODUCT.CREATE_ERROR
        });
    }
};

const editProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            category_id,
            name,
            slug,
            description,
            price,
            discount_price,
            stock,
            sku,
            image
        } = req.body;

        if (!category_id || !name || !slug || price === undefined || price === null) {
            return res.status(400).json({
                success: false,
                message: messages.COMMON.INVALID_REQUEST
            });
        }

        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                success: false,
                message: "Price must be a valid non-negative number"
            });
        }

        const result = await updateProduct(
            id,
            category_id,
            name,
            slug,
            description || null,
            Number(price),
            discount_price === "" || discount_price === undefined || discount_price === null
                ? null
                : Number(discount_price),
            stock === undefined || stock === null || stock === ""
                ? 0
                : Number(stock),
            sku || null,
            image || null
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: messages.PRODUCT.NOT_FOUND
            });
        }

        res.status(200).json({
            success: true,
            message: messages.PRODUCT.UPDATE_SUCCESS
        });
    } catch (error) {
        console.error("Update product error:", error.message);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "Product slug or SKU already exists"
            });
        }

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                success: false,
                message: "Selected category does not exist"
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to update product"
        });
    }
};

const removeProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id) || Number(id) < 1) {
            return res.status(400).json({
                success: false,
                message: messages.COMMON.INVALID_REQUEST
            });
        }

        const result = await deleteProduct(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: messages.PRODUCT.NOT_FOUND
            });
        }

        res.status(200).json({
            success: true,
            message: messages.PRODUCT.DELETE_SUCCESS
        });
    } catch (error) {
        console.error("Delete product error:", error.message);

        res.status(500).json({
            success: false,
            message: messages.PRODUCT.DELETE_ERROR
        });
    }
};

module.exports = {
    getProducts,
    addProduct,
    editProduct,
    removeProduct
};