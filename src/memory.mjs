import { InMemoryChatMessageHistory } from "@langchain/core/chat_history";

const sessions = new Map();


export function getSessionHistory(sessionId) {
  if (!sessionId) {
    throw new Error("sessionId is required in getSessionHistory()");
  }

  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, new InMemoryChatMessageHistory());
  }

  return sessions.get(sessionId);
}