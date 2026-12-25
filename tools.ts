import path from "node:path";
import { readdir } from "node:fs/promises";
import type OpenAI from "openai";

export const toolSchemas: OpenAI.Chat.ChatCompletionTool[] = [
    {
        type: "function",
        function: {
            name: "listFiles",
            description: "List all files in the current directory, excluding hidden files and directories.",
            parameters: {
                type: "object",
                properties: {},
                required: []
            }
        }
    }
];

const ROOT = process.cwd();
const HIDDEN = ['.env', '.git', 'node_modules'];

function isHidden(rel: string): boolean {
    return rel.split(path.sep).some(part => HIDDEN.some(h => part.toLowerCase().startsWith(h)));
}

export async function listFiles(): Promise<string> {
    const entries = await readdir(ROOT, { withFileTypes: true });
    return entries.filter(entry => !isHidden(entry.name)).map(entry => entry.isDirectory() ? entry.name + '/' : entry.name).join('\n');
    // return entries.filter(entry => !isHidden(entry.name)).map(entry => entry.name + '/').join('\n');
}
// console.log(await listFiles());

