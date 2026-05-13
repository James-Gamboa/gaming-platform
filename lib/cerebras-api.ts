import Cerebras from "@cerebras/cerebras_cloud_sdk";

let cerebrasClient: Cerebras | null = null;

const getCerebrasApiKey = (): string => {
  const apiKey = process.env.CEREBRAS_API_KEY;
  if (!apiKey) {
    throw new Error("CEREBRAS_API_KEY is not set.");
  }
  return apiKey;
};

export const getCerebrasClient = (): Cerebras => {
  if (!cerebrasClient) {
    cerebrasClient = new Cerebras({ apiKey: getCerebrasApiKey() });
  }
  return cerebrasClient;
};

export type CerebrasChatCompletionParams = Pick<
  Cerebras.ChatCompletionCreateParams,
  "messages"
> &
  Partial<
    Pick<
      Cerebras.ChatCompletionCreateParams,
      "model" | "max_completion_tokens" | "temperature" | "top_p"
    >
  >;

const getFirstAssistantContent = (
  completion: Awaited<ReturnType<Cerebras["chat"]["completions"]["create"]>>,
): string | null | undefined => {
  if (
    !completion ||
    typeof completion !== "object" ||
    !("choices" in completion) ||
    !Array.isArray(completion.choices) ||
    completion.choices.length === 0
  ) {
    return undefined;
  }
  const choice = completion.choices[0] as {
    message?: { content?: string | null };
  };
  return choice.message?.content;
};

export const createCerebrasChatCompletion = async (
  params: CerebrasChatCompletionParams,
): Promise<string | null | undefined> => {
  const cerebras = getCerebrasClient();
  const completion = await cerebras.chat.completions.create({
    messages: params.messages,
    model: params.model ?? "llama3.1-8b",
    max_completion_tokens: params.max_completion_tokens ?? 1024,
    temperature: params.temperature ?? 0.2,
    top_p: params.top_p ?? 1,
    stream: false,
  });
  return getFirstAssistantContent(completion);
};

/** Same behavior as your sample `main()` — call from a Route Handler or script. */
export const runCerebrasExample = async (): Promise<void> => {
  const content = await createCerebrasChatCompletion({
    messages: [{ role: "user", content: "Why is fast inference important?" }],
  });
  console.log(content);
};
