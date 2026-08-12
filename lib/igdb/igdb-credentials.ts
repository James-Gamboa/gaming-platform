import "server-only";

const stripEnvQuotes = (value: string): string => {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
};

const readEnv = (key: string): string | undefined => {
  const raw = process.env[key];
  if (!raw) {
    return undefined;
  }
  const value = stripEnvQuotes(raw);
  return value.length > 0 ? value : undefined;
};

export const getTwitchClientId = (): string | undefined =>
  readEnv("TWITCH_CLIENT_ID");

export const getTwitchClientSecret = (): string | undefined =>
  readEnv("TWITCH_CLIENT_SECRET");

export const hasIgdbCredentials = (): boolean =>
  Boolean(getTwitchClientId() && getTwitchClientSecret());
