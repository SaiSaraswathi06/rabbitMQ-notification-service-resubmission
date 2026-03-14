const amqp=require("amqplib")

async function publishMessage(message){

const connection=await amqp.connect(process.env.RABBITMQ_URL)
const channel=await connection.createChannel()

const QUEUE=process.env.QUEUE_NAME

await channel.assertQueue(QUEUE,{durable:true})

channel.sendToQueue(
QUEUE,
Buffer.from(JSON.stringify(message)),
{persistent:true}
)

console.log("Message sent:",message)

}

module.exports=publishMessage