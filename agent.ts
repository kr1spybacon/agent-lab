import OpenAI from "openai";
import * as readline from "node:readline/promises";

const client = new OpenAI({
    baseURL: "https://integrate.api.nvidia.com/v1",
    apiKey: process.env.NVIDIA_API_KEY,
    timeout: 60_000,
});

const MODEL = 'nvidia/nemotron-3.5-super-vl-120b-a12b';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    {
        role: 'system',
        content: 'You are a helpfil assistant. Be brief',
    }
]

while(true) {
    const question = await rl.question("You: ");
    if (question === 'exit') break;
    console.log(question);
    messages.push({
        role: 'user',
        content: question,
    });
    const res = await client.chat.completions.create({
        model: MODEL,
        messages,
    });
    const reply = res.choices[0].message;
    messages.push(reply);
    console.log('Agnet: ', reply.content);
}
rl.close();