import { createCerebrasChatCompletion } from "../lib/cerebras-api";

const promptFromEnv = process.env.CEREBRAS_PROMPT?.trim();
const promptFromArgv = process.argv.slice(2).join(" ").trim();
const prompt = promptFromArgv || promptFromEnv;

const run = async (): Promise<void> => {
  if (!prompt) {
    const content = await createCerebrasChatCompletion({
      messages: [{ role: "user", content: "Why is fast inference important?" }],
    });
    console.log(content);
    return;
  }

  const content = await createCerebrasChatCompletion({
    messages: [{ role: "user", content: prompt }],
  });
  console.log(content ?? "(empty response)");
};

void run().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
