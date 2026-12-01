/**
 * The "What's new" screen. Add a new update at the top: each player sees the
 * newest one once, before they play, and can read all of them in the cabinet.
 */
export type UpdateItem = {
  icon: string;
  title: string;
  text: string;
  /** Where "Show me" goes. Leave out for items with nothing to point at. */
  href?: string;
};

export type Update = { id: string; label: string; tagline?: string; items: UpdateItem[] };

export const UPDATES: Update[] = [
  {
    id: "2026-12-keep-gifts",
    label: "December 2026",
    tagline: "A little update for you😄🌹",
    items: [
      {
        icon: "🌻",
        title: "Open your flowers again",
        text: "Tap any flower in your vase to see who sent it and their message.",
        href: "/cabinet?tab=gifts&hint=vase",
      },
      {
        icon: "📷",
        title: "Save gifts as pictures",
        text: "Open any gift and tap Save as picture to keep it in your photos.",
        href: "/cabinet?tab=gifts&hint=received",
      },
      {
        icon: "✍️",
        title: "Longer messages",
        text: "Gifts can carry a proper note now, and you choose if it goes in the newspaper.",
      },
    ],
  },
  {
    id: "2026-11-meanings",
    label: "November 2026",
    items: [
      { icon: "📖", title: "Word meanings", text: "See what the word means after you finish." },
      { icon: "🌸", title: "Flower Shower everywhere (gift update)", text: "Petals fall once on each screen for the day." },
    ],
  },
  {
    id: "2026-11-badges",
    label: "November 2026",
    items: [
      { icon: "🏅", title: "Badges", text: "40 badges for wins, streaks and funny fails." },
      { icon: "📰", title: "The Monday Newspaper", text: "Every cup result makes the front page." },
      { icon: "🎁", title: "Gifts and your flower vase", text: "The loser sends the winner a gift. Six flowers fill a vase." },
    ],
  },
];

export const LATEST_UPDATE = UPDATES[0];
export const UPDATE_BY_ID = new Map(UPDATES.map((u) => [u.id, u]));
