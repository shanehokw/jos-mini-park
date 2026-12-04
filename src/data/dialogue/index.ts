// Register every dialogue file here. The key is what scene.ts uses in `dialogue: "..."`.
import hello from "./hello";
import signpost from "./signpost";

export const dialogues = {
  hello,
  signpost,
};

export type DialogueId = keyof typeof dialogues;
