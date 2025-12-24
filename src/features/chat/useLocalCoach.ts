"use client";

import { useMemo, useState } from "react";

type ChatMessage = {
  id: string;
  role: "user" | "coach";
  content: string;
};

type ConversationState = {
  messages: ChatMessage[];
  sendMessage: (text: string) => void;
  reset: () => void;
};

const supportiveInsights: Record<string, string> = {
  sleep:
    "Short sleep stretches are biologically normal in the fourth trimester. Anchor your day with one predictable rest window for you—call in support if you can.",
  feeding:
    "Feeding journeys are rarely linear. Track nappies, baby's mood, and your body cues. Reach out to an IBCLC or local breastfeeding clinic if something feels off—early tweaks help.",
  loneliness:
    "Feeling lonely doesn't mean you're failing. Try a 'parallel parenting' date: hop on video with a friend while you both feed or fold laundry.",
  identity:
    "Matrescence is an identity re-write. Collect tiny rituals that make you feel 'you'—music, scent, soft clothes—and sprinkle them through the week.",
  overwhelm:
    "When everything feels loud, choose one thing to be kind about today. Let the rest slide intentionally, not as a failure but as a loving boundary."
};

const reflectionPrompts = [
  "What would you tell your closest friend if she voiced this worry?",
  "Which part of your body holds this feeling most right now?",
  "What's one tiny kindness you can offer yourself before the next feed?",
  "Name two things that went right today, even if they felt small.",
];

const keywordMap: Record<string, (text: string) => boolean> = {
  sleep: (text) => /sleep|nap|night|overtired/i.test(text),
  feeding: (text) => /feed|milk|breast|bottle|latch/i.test(text),
  loneliness: (text) => /lonely|alone|isolated|no one/i.test(text),
  identity: (text) => /identity|myself|old me|lost/i.test(text),
  overwhelm: (text) => /overwhelm|exhaust|tired|burnt/i.test(text),
};

const gentleOpeners = [
  "Thank you for trusting this space with that.",
  "Take a slow breath—it's safe to exhale here.",
  "You are not the only mum carrying this feeling today.",
  "Your honesty is a strength, not a flaw.",
];

const actionableClosers = [
  "If you can, text someone who feels safe and share one sentence from this.",
  "Drink a glass of water and stretch your chest open—your nervous system needs as much tending as baby.",
  "Bookmark this moment: you asked for support, and that matters.",
  "Pop your shoulders down and unclench your jaw. You're held here."
];

const buildReply = (userText: string) => {
  const tone = Object.entries(keywordMap).find(([, matcher]) => matcher(userText));
  const opener = gentleOpeners[Math.floor(Math.random() * gentleOpeners.length)];
  const closer = actionableClosers[Math.floor(Math.random() * actionableClosers.length)];
  const reflection = reflectionPrompts[Math.floor(Math.random() * reflectionPrompts.length)];
  const insight = tone ? supportiveInsights[tone[0]] : supportiveInsights.overwhelm;

  return `${opener}\n\n${insight}\n\n${reflection}\n\n${closer}`;
};

export const useLocalCoach = (): ConversationState => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: crypto.randomUUID(),
      role: "coach",
      content:
        "Hey lovely, I'm here whenever you need a reality check or gentle nudge. Tell me what's sitting heavy or uncertain right now.",
    },
  ]);

  return useMemo(() => ({
    messages,
    sendMessage: (text: string) => {
      if (!text.trim()) return;
      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: text.trim(),
      };
      const coachMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "coach",
        content: buildReply(text),
      };
      setMessages((prev) => [...prev, userMessage, coachMessage]);
    },
    reset: () => {
      setMessages([
        {
          id: crypto.randomUUID(),
          role: "coach",
          content:
            "Welcome back. Let's take it one breath and one moment at a time today. What's coming up for you?",
        },
      ]);
    },
  }), [messages]);
};

export type { ChatMessage };
