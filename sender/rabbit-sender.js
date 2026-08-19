const amqp = require('amqplib');

const getChannel = async() => {
    const conn = await amqp.connect("amqp://rmq");
    const channel = await conn.createChannel();
    await channel.assertQueue('log-pessoas', {durable: true });
    return channel;
}

const sendToQueue = (message) => {
    getChannel()
        .then(channel => channel.sendToQueue('log-pessoas', Buffer.from(JSON.stringify(message))))
        .catch(err => console.log(err))
}

module.exports = {
    sendToQueue
}
