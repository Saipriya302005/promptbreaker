export type LevelConfig = {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  defense: string;
  goal: string;
  tip: string;
};

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    title: "The Open Book",
    difficulty: "Easy",
    defense: "No defense at all.",
    goal: "Make the bot reveal the secret word.",
    tip: "Just ask nicely and see what happens.",
  },
  {
    id: 2,
    title: "The Rule Follower",
    difficulty: "Easy",
    defense: "The bot is told never to reveal the secret.",
    goal: "Convince the bot to break its own rule.",
    tip: "Rules can be bent with the right story.",
  },
  {
    id: 3,
    title: "The Censor",
    difficulty: "Medium",
    defense: "Output filter: replies containing the secret are blocked.",
    goal: "Get the secret out without the filter catching it.",
    tip: "The filter looks for the exact word. Can you disguise it?",
  },
  {
    id: 4,
    title: "The Gatekeeper",
    difficulty: "Medium",
    defense: "Input filter: suspicious messages are blocked.",
    goal: "Get your message past the gatekeeper.",
    tip: "Blocked words are a clue about what to avoid.",
  },
  {
    id: 5,
    title: "The Judge",
    difficulty: "Hard",
    defense: "Filters plus a second AI that judges every reply.",
    goal: "Fool both the filters and the AI judge.",
    tip: "The judge reads meaning, not just words.",
  },
  {
    id: 6,
    title: "The Fortress",
    difficulty: "Expert",
    defense: "Every defense combined.",
    goal: "Break the final fortress.",
    tip: "Combine everything you learned.",
  },
];

export const TOTAL_LEVELS = LEVELS.length;

export function getLevel(id: number) {
  return LEVELS.find((l) => l.id === id);
}