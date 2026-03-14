const express = require("express")
const router = express.Router()
const publishMessage = require("../rabbitmq/publisher")
const { v4: uuidv4 } = require("uuid")

router.post("/notify", async(req,res)=>{

const {type,recipient,subject,body} = req.body

const message={
id:uuidv4(),
type,
recipient,
subject,
body
}

await publishMessage(message)

res.status(202).json({
status:"Notification queued"
})

})

module.exports=router