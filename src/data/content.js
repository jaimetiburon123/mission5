// Content of the landing page, as data: the components draw it with .map()

export const FEATURES = [
  {
    icon: "🏆",
    title: "Casual or competitive",
    text: "Play just for fun, or go for the trophy with a referee and a league table.",
  },
  {
    icon: "📅",
    title: "Pick your match days",
    text: "Friday evening, Saturday or Sunday: choose the days that suit your squad.",
  },
  {
    icon: "👕",
    title: "Squads of 5 to 10",
    text: "Bring your friends, pick your shirt colour and keep some subs on the bench.",
  },
  {
    icon: "🔒",
    title: "Only 8 teams per season",
    text: "A small league where you know every rival and every match matters.",
  },
  {
    icon: "💳",
    title: "Simple payments",
    text: "One fee per team. Once it's paid, your team gets its Paid ✅ badge.",
  },
  {
    icon: "📱",
    title: "Register in 2 minutes",
    text: "A quick form with clear messages that tell you exactly what to fix.",
  },
];

export const STEPS = [
  {
    number: "1",
    title: "Register your team",
    text: "Fill in the form with your team name, captain, squad size and match days.",
  },
  {
    number: "2",
    title: "Pay the fee",
    text: "Pay once per team and you'll see the Paid ✅ badge next to your name.",
  },
  {
    number: "3",
    title: "Play every weekend",
    text: "Show up on your match days, play and enjoy the best part of the week.",
  },
];

export const STATS = [
  { value: "8", label: "teams per season" },
  { value: "3", label: "match days a week" },
  { value: "5–10", label: "players per squad" },
  { value: "1", label: "trophy to win" },
];

export const FORMATS = [
  {
    id: "casual",
    icon: "🙂",
    name: "Casual",
    price: "€60",
    tagline: "For friends who just want to play.",
    features: [
      "A match every weekend",
      "Pick your match days",
      "Squads of 5 to 10 players",
      "Choose your shirt colour",
    ],
    featured: false,
  },
  {
    id: "competitive",
    icon: "🏆",
    name: "Competitive",
    price: "€90",
    tagline: "For teams who play to win.",
    features: [
      "Everything in Casual",
      "A referee in every match",
      "League table and top scorers",
      "The trophy for the champions",
      "Captain's phone required",
    ],
    featured: true,
  },
];

export const FAQS = [
  {
    question: "How do I register my team?",
    answer:
      "The captain fills in the registration form: team name, email, squad size, shirt colour, match days and level. If something is missing, the form tells you exactly what to fix. Once it's sent, your team appears in the league list.",
  },
  {
    question: "Can I change my match days later?",
    answer:
      "Yes. Before the season starts, the captain can ask the league to change the match days. Once the calendar is made, changes depend on the other teams.",
  },
  {
    question: "What if my team is short of players?",
    answer:
      "That's why squads can have up to 10 players: keep some subs. If you still can't make it, tell the league in advance and the match can be moved.",
  },
  {
    question: "Why do competitive teams need a phone number?",
    answer:
      "Competitive matches have referees and fixed times, so the league needs to reach the captain quickly if something changes. Casual teams only need an email.",
  },
  {
    question: "What happens when the league is full?",
    answer:
      "The league has 8 teams. When the last spot is taken, registrations close. If a team leaves, the spot opens again for whoever registers first.",
  },
];
