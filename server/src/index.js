import express from "express"
import chalk from "chalk"
import { db } from "./db/index.js";
import authRoutes from "./routes/auth.routes.js"
import productsRoutes from "./routes/product.routes.js"

const app = express();
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes)

const PORT = process.env.PORT || 8000;



app.listen(PORT, () => {
 console.log(chalk.blue(`Server is running on port ${PORT}`));
})