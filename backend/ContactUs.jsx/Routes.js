import express from "express"
import { ContactSave } from "./Controller.js"

const app = express()

app.post("/save/contact",ContactSave)

export default app