const connectDB = require('./config/db');
const {
    createProduct,
    getAllProducts,
    updateProduct,
    deleteProduct,
    findProductByCategory
} = require('./controllers/productController');

const runLab = async () => {
    await connectDB();

    // CREATE
    await createProduct({
        name: "Laptop",
        price: 1200,
        category: "electronics",
        inStock: true
    });

    // READ
    await getAllProducts();

    // UPDATE
    await updateProduct("Laptop", 1000, "computers");

    // FIND BY CATEGORY
    await findProductByCategory("computers");

    // DELETE
    await deleteProduct("Laptop");

    process.exit();
};

runLab();