import OpenAI from "openai";
import { toolSchemas, listFiles } from "./tools.ts";

const MODEL = 'nvidia/nemotron-3.5-super-vl-120b-a12b';
const client = new OpenAI({
    baseURL: "https://integrate.api.nvidia.com/v1",
    apiKey: process.env.NVIDIA_API_KEY,
    timeout: 60_000,
});

export async function runAgent(messages: OpenAI.Chat.ChatCompletionMessageParam[]): Promise<string> {
    while(true) {
        const res = await client.chat.completions.create({
            model: MODEL,
            messages,
            tools: toolSchemas,
        });
        const reply = res.choices[0].message;
        messages.push(reply);
        if (!reply.tool_calls || reply.tool_calls.length === 0) {
            return reply.content || '';
        }
        for (const call of reply.tool_calls) {
            if (call.type !== "function") continue;
            const toolCallRes = await listFiles();
            messages.push({
                role: 'tool',
                tool_call_id: call.id,
                content: toolCallRes,
            });
        }
    }
}