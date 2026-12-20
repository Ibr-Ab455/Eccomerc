
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { productsTable } from "../db/schema/product.schema.js";

//create product
export const createProduct = async(req, res) => {
    try{
        const { name, description, price } = req.body;

        const [product] = await db.insert(productsTable).values({
         name,
         description,
         price,
        }).returning();

      return res.status(201).json({
       sucess: true,
       message: "Product created sucessfully",
       data: product
      })
    }catch(error){
        console.log(error);
      return res.status(500).json({
       sucess: false,
       message: "khalad aya dhacay",
       
      })
    }
}

//get all Products
export const getAllProducts = async(req, res) => {
    try{
        
     const products = await db.select().from(productsTable);

      return res.status(201).json({
       sucess: true,
       products: products.length,
       message: "Product created sucessfully",
       data: products
      })
    }catch(error){
    console.log(error);
      return res.status(500).json({
       sucess: false,
       message: "khalad aya dhacay",
       
      })
    }
}

//get one product
export const getOneProduct = async(req, res) => {
    try{

        const id = req.params.id
        
       const [product] = await db.select().from(productsTable)
       .where(eq(productsTable.id, id));

       if(!product){
        return res.status(404).json({
         sucess: false,
         message: "product not found"
        })
       }

      return res.status(200).json({
       sucess: true,
       data: product
      })
    }catch(error){
    console.log(error);
      return res.status(500).json({
       sucess: false,
       message: "khalad aya dhacay",
       
      })
    }
}

//update product
export const updateProducts = async(req, res) => {
    try{

        const id = req.params.id;
        const { name, description, price } = req.body;
        
        const [product] = await db.update(productsTable)
        .set({
         name,
         description,
         price
        }).where(eq(productsTable.id, id)).returning();
        
        

       if(!product){
        return res.status(404).json({
         sucess: false,
         message: "product not found"
        })
       }

      return res.status(200).json({
       sucess: true,
       data: product
      })
    }catch(error){
    console.log(error);
      return res.status(500).json({
       sucess: false,
       message: "khalad aya dhacay",
       
      })
    }
}

//delet