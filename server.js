import webhookHandler from "./WebhookService.js"
import express from "express"
const app = express()
const port = 3000
app.use(express.json())

app.use(express.json())


app.post("/webhook", webhookHandler)

app.get("/", (req, res) =>{
   res.send("RIEN A VOIR ICI")
})

app.listen(port, () => {
  console.log("Serveur webhook en écoute sur port 3000")
})
