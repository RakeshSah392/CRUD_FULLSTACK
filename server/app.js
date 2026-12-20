import express from "express"
import cors from "cors"
import routes from "./route/books.routes.js"
import errorMiddleware from "./middleware/error.middlewares.js"

const app = express()
app.use(cors())
app.use(express.json())

app.get("/", (req, res) =>{
    res.status(200).json({
        success: true,
        message: "Routes API connected successfully"
    })
})

app.use("/api/v1/book", routes)

app.use((req, res) =>{
    res.status(404).json({
        success: false,
        message: `Failed to get the route ${req.originalUrl}`
    })
})

app.use(errorMiddleware);

export default app;
