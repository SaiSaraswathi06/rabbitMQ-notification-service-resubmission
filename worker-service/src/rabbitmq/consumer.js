const amqp=require("amqplib")

const processedMessages=new Set()

async function startConsumer(){

const connection=await amqp.connect(process.env.RABBITMQ_URL)
const channel=await connection.createChannel()

const QUEUE=process.env.QUEUE_NAME

await channel.assertQueue(QUEUE,{durable:true})

channel.consume(QUEUE,(msg)=>{

try{

const data=JSON.parse(msg.content.toString())

if(processedMessages.has(data.id)){
console.log("Duplicate skipped:",data.id)
channel.ack(msg)
return
}

processedMessages.add(data.id)

if(data.type==="email"){

console.log("EMAIL NOTIFICATION")
console.log("To:",data.recipient)
console.log("Subject:",data.subject)
console.log("Body:",data.body)

}

else if(data.type==="sms"){

console.log("SMS NOTIFICATION")
console.log("To:",data.recipient)
console.log("Message:",data.body)

}

channel.ack(msg)

}catch(error){

console.log("Processing failed")

channel.nack(msg,false,false)

}

})

}

module.exports=startConsumer