export interface Character {
  id: string;
  name: string;
  fullName: string;
  color: string;
  colorSecondary: string;
  tagline: string;
  description: string;
  traits: {
    name: string;
    percentage: number;
    color: string;
  }[];
  quotes: string[];
  strengths: string[];
  catchphrase: string;
  emoji: string;
  iconicQuote?: string;
}

export const characters: Character[] = [
  {
    id: "rancho",
    name: "Rancho",
    fullName: "Rancchoddas Shamaldas Chanchad",
    color: "hsl(340, 82%, 52%)",
    colorSecondary: "hsl(340, 82%, 70%)",
    tagline: "The Genius Rebel",
    description: "You're a free-spirited innovator who believes learning should be about passion, not grades. You challenge the system, inspire others, and always find creative solutions to problems.",
    traits: [
      { name: "Creativity", percentage: 95, color: "hsl(340, 82%, 52%)" },
      { name: "Leadership", percentage: 88, color: "hsl(207, 90%, 54%)" },
      { name: "Empathy", percentage: 92, color: "hsl(88, 100%, 51%)" },
      { name: "Courage", percentage: 90, color: "hsl(54, 100%, 62%)" },
      { name: "Wisdom", percentage: 85, color: "hsl(291, 64%, 42%)" },
    ],
    quotes: [
      "Follow excellence, success will chase you!",
      "Life is a race, if you don't run fast, you'll be like a broken egg!",
      "All is well!"
    ],
    strengths: ["Problem Solver", "Innovator", "Natural Leader", "Empathetic Friend"],
    catchphrase: "Aal Izz Well!",
    emoji: "🎓"
  },
  {
    id: "farhan",
    name: "Farhan",
    fullName: "Farhan Qureshi",
    color: "hsl(207, 90%, 54%)",
    colorSecondary: "hsl(207, 90%, 70%)",
    tagline: "The Passionate Artist",
    description: "You're someone who dreams big but often feels pulled between expectations and passion. Deep down, you know what you love, and when you finally embrace it, you soar.",
    traits: [
      { name: "Creativity", percentage: 90, color: "hsl(340, 82%, 52%)" },
      { name: "Loyalty", percentage: 95, color: "hsl(207, 90%, 54%)" },
      { name: "Sensitivity", percentage: 88, color: "hsl(88, 100%, 51%)" },
      { name: "Humor", percentage: 85, color: "hsl(54, 100%, 62%)" },
      { name: "Determination", percentage: 80, color: "hsl(291, 64%, 42%)" },
    ],
    quotes: [
      "I was born to be a wildlife photographer!",
      "Dost fail ho jaye toh dukh hota hai... lekin dost first aaye toh zyada dukh hota hai!",
      "Photography is my passion, not engineering!"
    ],
    strengths: ["Artistic Eye", "Loyal Friend", "Storyteller", "Emotionally Aware"],
    catchphrase: "Follow your heart!",
    emoji: "📷"
  },
  {
    id: "raju",
    name: "Raju",
    fullName: "Raju Rastogi",
    color: "hsl(54, 100%, 62%)",
    colorSecondary: "hsl(54, 100%, 75%)",
    tagline: "The Anxious Believer",
    description: "You carry the weight of expectations on your shoulders but have a heart of gold. You're superstitious, anxious, but incredibly loyal and brave when it matters most.",
    traits: [
      { name: "Loyalty", percentage: 98, color: "hsl(340, 82%, 52%)" },
      { name: "Honesty", percentage: 95, color: "hsl(207, 90%, 54%)" },
      { name: "Anxiety", percentage: 75, color: "hsl(88, 100%, 51%)" },
      { name: "Bravery", percentage: 88, color: "hsl(54, 100%, 62%)" },
      { name: "Faith", percentage: 92, color: "hsl(291, 64%, 42%)" },
    ],
    quotes: [
      "One day I will not be scared!",
      "Family first, always!",
      "Dosti... sabse important hai!"
    ],
    strengths: ["Unwavering Loyalty", "Honest to a Fault", "Family-Oriented", "Hidden Courage"],
    catchphrase: "Jai Bajrang Bali!",
    emoji: "🙏"
  },
  {
    id: "pia",
    name: "Pia",
    fullName: "Pia Sahastrabuddhe",
    color: "hsl(88, 100%, 51%)",
    colorSecondary: "hsl(88, 100%, 70%)",
    tagline: "The Compassionate Rebel",
    description: "You're intelligent, independent, and unafraid to stand up against injustice. You balance tradition with modernity and fight for what you believe in.",
    traits: [
      { name: "Intelligence", percentage: 92, color: "hsl(340, 82%, 52%)" },
      { name: "Compassion", percentage: 95, color: "hsl(207, 90%, 54%)" },
      { name: "Independence", percentage: 90, color: "hsl(88, 100%, 51%)" },
      { name: "Courage", percentage: 88, color: "hsl(54, 100%, 62%)" },
      { name: "Love", percentage: 94, color: "hsl(291, 64%, 42%)" },
    ],
    quotes: [
      "I won't marry someone I don't love!",
      "Sometimes you have to break the rules to do the right thing.",
      "Intelligence is not just about grades!"
    ],
    strengths: ["Strong-Willed", "Caring Heart", "Independent Thinker", "Brave Lover"],
    catchphrase: "Love conquers all!",
    emoji: "💚"
  },
  {
    id: "virus",
    name: "Virus",
    fullName: "Viru Sahastrabuddhe",
    color: "hsl(291, 64%, 42%)",
    colorSecondary: "hsl(291, 64%, 60%)",
    tagline: "The Perfectionist",
    description: "You believe in excellence through discipline and hard work. Though you may seem strict, you push people to achieve their best and have high standards.",
    traits: [
      { name: "Discipline", percentage: 98, color: "hsl(340, 82%, 52%)" },
      { name: "Knowledge", percentage: 95, color: "hsl(207, 90%, 54%)" },
      { name: "Strictness", percentage: 92, color: "hsl(88, 100%, 51%)" },
      { name: "Pride", percentage: 85, color: "hsl(54, 100%, 62%)" },
      { name: "Hidden Care", percentage: 78, color: "hsl(291, 64%, 42%)" },
    ],
    quotes: [
      "Life is a race. If you don't run fast, you'll be trampled!",
      "Excellence is not a skill, it's an attitude!",
      "First rank is earned, not given!"
    ],
    strengths: ["Disciplined", "Knowledgeable", "High Standards", "Secretly Caring"],
    catchphrase: "Life is a race!",
    emoji: "🎖️"
  },
  {
    id: "chatur",
    name: "Chatur",
    fullName: "Chatur Ramalingam (Silencer)",
    color: "hsl(36, 100%, 50%)",
    colorSecondary: "hsl(36, 100%, 65%)",
    tagline: "The Ambitious Competitor",
    description: "You're driven by success and competition. You work incredibly hard, sometimes at the expense of understanding. You're determined to prove everyone wrong.",
    traits: [
      { name: "Ambition", percentage: 98, color: "hsl(340, 82%, 52%)" },
      { name: "Hard Work", percentage: 95, color: "hsl(207, 90%, 54%)" },
      { name: "Competition", percentage: 92, color: "hsl(88, 100%, 51%)" },
      { name: "Memory", percentage: 90, color: "hsl(54, 100%, 62%)" },
      { name: "Confidence", percentage: 88, color: "hsl(291, 64%, 42%)" },
    ],
    quotes: [
      "I will beat you one day!",
      "Hard work always pays off!",
      "Competition makes us better!"
    ],
    strengths: ["Incredibly Hardworking", "Never Gives Up", "Goal-Oriented", "Resilient"],
    catchphrase: "Chamatkaar!",
    emoji: "📚"
  },
  {
    id: "joy",
    name: "Joy Lobo",
    fullName: "Joy Lobo",
    color: "hsl(4, 90%, 58%)",
    colorSecondary: "hsl(4, 90%, 70%)",
    tagline: "The Tragic Dreamer",
    description: "You're a brilliant mind crushed by a system that doesn't understand you. You represent the importance of mental health and the cost of rigid expectations.",
    traits: [
      { name: "Innovation", percentage: 95, color: "hsl(340, 82%, 52%)" },
      { name: "Creativity", percentage: 92, color: "hsl(207, 90%, 54%)" },
      { name: "Sensitivity", percentage: 90, color: "hsl(88, 100%, 51%)" },
      { name: "Passion", percentage: 88, color: "hsl(54, 100%, 62%)" },
      { name: "Vulnerability", percentage: 85, color: "hsl(291, 64%, 42%)" },
    ],
    quotes: [
      "My invention could change the world!",
      "Why can't they see my potential?",
      "Innovation needs time and support."
    ],
    strengths: ["Brilliant Inventor", "Creative Thinker", "Passionate", "Ahead of Time"],
    catchphrase: "Dream big!",
    emoji: "💡"
  },
  {
    id: "mms",
    name: "MM",
    fullName: "Millimeter (MM)",
    color: "hsl(187, 100%, 42%)",
    colorSecondary: "hsl(187, 100%, 60%)",
    tagline: "The Loyal Sidekick",
    description: "You're always there for your friends, even when things get tough. You may not be the leader, but your support and friendship are invaluable.",
    traits: [
      { name: "Loyalty", percentage: 96, color: "hsl(340, 82%, 52%)" },
      { name: "Friendship", percentage: 94, color: "hsl(207, 90%, 54%)" },
      { name: "Humor", percentage: 88, color: "hsl(88, 100%, 51%)" },
      { name: "Reliability", percentage: 92, color: "hsl(54, 100%, 62%)" },
      { name: "Humility", percentage: 90, color: "hsl(291, 64%, 42%)" },
    ],
    quotes: [
      "Friends forever!",
      "I'll always be there for you!",
      "Together we can do anything!"
    ],
    strengths: ["Always Reliable", "Great Friend", "Humble", "Supportive"],
    catchphrase: "Friendship first!",
    emoji: "🤝"
  },
];

export const getRandomCharacter = (): Character => {
  const randomIndex = Math.floor(Math.random() * characters.length);
  return characters[randomIndex];
};

export const getCharacterById = (id: string): Character | undefined => {
  return characters.find(char => char.id === id);
};

export const getRandomCharactersForGroup = (count: number): Character[] => {
  const result: Character[] = [];
  for (let i = 0; i < count; i++) {
    result.push(characters[i % characters.length]);
  }
  // Shuffle the array
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
