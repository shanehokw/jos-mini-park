import { defineDialogue } from "../types";

// Placeholder shared by everyone in the park. Give someone their own file to replace it.
export default defineDialogue({
  start: {
    text: "Hi! Lovely day at the park, isn't it?",
    choices: [
      { label: "It really is!", next: "agree" },
      { label: "See you around." },
    ],
  },
  agree: {
    text: "Enjoy your walk!",
  },
});
