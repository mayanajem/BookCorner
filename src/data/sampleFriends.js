export const sampleFriends = [
  {
    id: "maya",
    name: "Maya",
    challengeChapters: 3,
    reading: "The Midnight Library",
    read: ["Piranesi", "The Alchemist"],
    favorite: "Piranesi",
    quote: "The Beauty of the House is immeasurable.",
    review: "A strange, quiet story that kept me curious to the end.",
    rating: 5,
  },
  {
    id: "yara",
    name: "Yara",
    challengeChapters: 2,
    reading: "Atomic Habits",
    read: ["The Alchemist", "The Psychology of Money"],
    favorite: "The Alchemist",
    quote: "It's the possibility of having a dream come true that makes life interesting.",
    review: "Short enough for a weekend, with a story that stays with you.",
    rating: 5,
  },
];

export const friendSuggestion = {
  friend: sampleFriends[0].name,
  title: sampleFriends[0].favorite,
  author: "Susanna Clarke",
  genre: "Fantasy",
  totalPages: 272,
};
