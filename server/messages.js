const messages = {
    COMMON: {
        SUCCESS: "Operation completed successfully",
        INTERNAL_SERVER_ERROR: "Internal server error",
        INVALID_REQUEST: "Invalid request",
        NOT_FOUND: "Resource not found"
    },

    CATEGORY: {
        FETCH_SUCCESS: "Categories fetched successfully",
        FETCH_ERROR: "Failed to fetch categories",
        CREATE_SUCCESS: "Category created successfully",
        CREATE_ERROR: "Failed to create category",
        UPDATE_SUCCESS: "Category updated successfully",
        UPDATE_ERROR: "Failed to update category",
        DELETE_SUCCESS: "Category deleted successfully",
        DELETE_ERROR: "Failed to delete category",
        NOT_FOUND: "Category not found",
        ALREADY_EXISTS: "Category already exists"
    },

    PRODUCT: {
        FETCH_SUCCESS: "Products fetched successfully",
        FETCH_ERROR: "Failed to fetch products",
        CREATE_SUCCESS: "Product created successfully",
        CREATE_ERROR: "Failed to create product",
        UPDATE_SUCCESS: "Product updated successfully",
        UPDATE_ERROR: "Failed to update product",
        DELETE_SUCCESS: "Product deleted successfully",
        DELETE_ERROR: "Failed to delete product",
        NOT_FOUND: "Product not found"
    },

    USER: {
        REGISTER_SUCCESS: "User registered successfully",
        REGISTER_ERROR: "Failed to register user",
        LOGIN_SUCCESS: "Login successful",
        LOGIN_ERROR: "Login failed",
        FETCH_SUCCESS: "Users fetched successfully",
        FETCH_ERROR: "Failed to fetch users",
        NOT_FOUND: "User not found",
        INVALID_CREDENTIALS: "Invalid email or password"
    },

    CART: {
        FETCH_SUCCESS: "Cart fetched successfully",
        ADD_SUCCESS: "Product added to cart successfully",
        UPDATE_SUCCESS: "Cart updated successfully",
        REMOVE_SUCCESS: "Product removed from cart successfully",
        ERROR: "Failed to process cart request"
    },

    ORDER: {
        CREATE_SUCCESS: "Order placed successfully",
        CREATE_ERROR: "Failed to place order",
        FETCH_SUCCESS: "Orders fetched successfully",
        FETCH_ERROR: "Failed to fetch orders",
        NOT_FOUND: "Order not found",
        UPDATE_SUCCESS: "Order updated successfully"
    },

    PAYMENT: {
        SUCCESS: "Payment completed successfully",
        FAILED: "Payment failed",
        PENDING: "Payment is pending"
    }
};

module.exports = messages;