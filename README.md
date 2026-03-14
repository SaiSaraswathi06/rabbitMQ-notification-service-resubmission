# RabbitMQ Event Driven Notification Service

## Architecture

Client → API → RabbitMQ → Worker

## Run

docker-compose up --build

## Endpoint

POST /notify

Example payload:

{
"type":"email",
"recipient":"user@test.com",
"subject":"Hello",
"body":"Test message"
}