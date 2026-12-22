import OpenAI from "openai";

const client = new OpenAI({
    baseURL: "https://integrate.api.nvidia.com/v1",
    apiKey: process.env.NVIDIA_API_KEY,
    timeout: 30_000,
    maxRetries: 0,
});

const res = await client.chat.completions.create(
    {
        model: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
        messages: [
        {
            role: 'user',
            content: 'Say hello in one sentence.',
        },
        ],
    },
)

console.log(res.choices[0]);