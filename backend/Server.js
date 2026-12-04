const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()
const bcrypt = require('bcrypt')
const User = require('./models/User')
const Product = require('./models/Product')

const app = express()

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected Successfully..."))
.catch((err) => console.log("DB Connection Error:", err))

app.get("/", (req, res) => {
    res.send("Welcome To Shopping Management System")
})

// 1. ADMIN PASSCODE VERIFICATION
app.post("/admin", (req, res) =>
{
    try
    {
        if(req.body.password === process.env.ADMIN_PASSWORD)
        {
            res.json({message: "Admin Access Granted"})
        }
        else
        {
            res.status(401).json({message: "Incorrect Passcode"})
        }
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
})

// 2. GET ALL PRODUCTS
app.get("/products", async (req, res) =>
{
    try
    {
        const products = await Product.find()

        res.json(products)
    }
    catch(err)
    {
        res.status(500).json({message: err.message})
    }
})

// 3. GET PRODUCT BY ID
app.get("/products/:id", async (req,res) =>
{
    try
    {
        const product = await Product.findById(req.params.id)

        if(!product)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }

        res.json(product)
    }
    catch(err)
    {
        res.status(400).json({message: "Invalid Product ID"})
    }
})

// 4. INSERT NEW PRODUCT
app.post("/newpro",async(req,res) =>
{
    try
    {
        const newPro = new Product(
        {
            name: req.body.name,
            price: req.body.price,
            quantity: req.body.quantity,
            category: req.body.category
        })

        const savedProduct = await newPro.save()

        res.status(201).json(
        {
            message: "Data Insertion Success",
            product: savedProduct
        })
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
})

// 5. UPDATE PRODUCT
app.put("/updpro/:id", async (req, res) =>
{
    try
    {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                price: req.body.price,
                quantity: req.body.quantity,
                category: req.body.category
            },
            {
                new: true,
                runValidators: true
            }
        )

        if(!updatedProduct)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }

        res.json(
        {
            message: "Record Updated Successfully",
            product: updatedProduct
        })
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
})

// 6. DELETE PRODUCT
app.delete("/delpro/:id", async (req, res) =>
{
    try
    {
        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id
        )

        if(!deletedProduct)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }

        res.json(
        {
            message: "Deletion Successful",
            product: deletedProduct
        })
    }
    catch(err)
    {
        res.status(400).json({message: "Invalid Product ID"})
    }
})

// 7. CHECKOUT AND UPDATE PRODUCT QUANTITIES
app.post("/checkout", async (req, res) =>
{
    try
    {
        const items = req.body.items

        // Check stock availability
        for(const item of items)
        {
            const product = await Product.findById(item.id)

            if(!product)
            {
                return res.status(404).json({
                    message: "Product Not Found"
                })
            }

            if(product.quantity < item.quantity)
            {
                return res.status(400).json({
                    message: product.name + " has only " + product.quantity + " items available"
                })
            }
        }

        // Update stock quantities
        for(const item of items)
        {
            await Product.findByIdAndUpdate(
                item.id,
                {
                    $inc: { quantity: -item.quantity }
                }
            )
        }

        res.json({
            message: "Payment Successful! Stock Updated Successfully"
        })
    }
    catch(err)
    {
        res.status(500).json({message: err.message})
    }
})
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email Already Registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Student Registered Successfully"
        });

    }
    catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Registration Failed"
        });
    }
});


app.post("/login", async (req, res) =>
{
    try
    {
        const { email, password } = req.body;

        // Step 1: Find user using email
        const existingUser = await User.findOne({ email });

        // Step 2: Check whether user exists
        if (!existingUser)
        {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        // Step 3: Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        // Step 4: Check password result
        if (!isMatch)
        {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        // Step 5: Login successful
        res.status(200).json({
            message: "Login Successful",
            name: existingUser.name
        });
    }
    catch (err)
    {
        console.log("Login Error:", err);

        res.status(500).json({
            message: "Login Failed"
        });
    }
});

// START SERVER
app.listen(process.env.PORT || 3500, () =>
{
    console.log("Server is Running On PORT 3500")
})