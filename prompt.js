//bring control

import dotenv from "dotenv";
import OpenAI from "openai";
import readline from "readline";
dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

function chat(messages) {
  rl.question("You > ", async (question) => {
    messages.push({
      role: "user",
      content: question,
    });

    const response = await client.responses.create({
      model: "openai/gpt-oss-20b",
      instructions: "",
      input: messages,
    });

    messages.push({
      role: "assistant",
      content: response.output_text,
    });

    console.log("Assistant >", response.output_text);
    console.log("___");

    chat(messages);
  });
}

const SYSTEM_PROMPT = `
You are smart assistant who returns the sentiment of the user's message in one single word.
Always strictly from following words.
-sad
-happy
-exited
-frustrated
-bored
sleepy
`.trim();

function main() {
  const messages = [{
    role:"system",
    content:SYSTEM_PROMPT
  }]; // state
  chat(messages);
}
main();
