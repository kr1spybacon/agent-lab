import OpenAI from "openai";
import * as readline from "node:readline/promises";
import { runAgent } from "./core.ts";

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
    const reply = await runAgent(messages);
    console.log('Agent: ', reply);
    messages.push({
        role: 'assistant',
        content: reply,
    });
}
rl.close();