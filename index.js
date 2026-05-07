const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const OpenAI = require('openai');

const openai = new OpenAI({
apiKey: process.env.OPENAI_API_KEY
});

const client = new Client({
authStrategy: new LocalAuth()
});

client.on('qr', qr => {
qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
console.log('Bot Ready!');
});

client.on('message', async msg => {

if(msg.fromMe) return;

try {

const ai = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [
    {
      role: "system",
      content: "Reply like a friendly human in Telugu or English based on user language."
    },
    {
      role: "user",
      content: msg.body
    }
  ]
});

const reply = ai.choices[0].message.content;

msg.reply(reply);

} catch(err) {
console.log(err);
}

});

client.initialize();