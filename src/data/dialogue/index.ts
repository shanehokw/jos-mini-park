// Register every dialogue file here. The key is what scene.ts uses in `dialogue: "..."`.
import signpost from "./signpost";
import { farewells } from "./farewells";

export const dialogues = {
  signpost,
  ...farewells, // one per person, keyed by their model file name
};

export type DialogueId = keyof typeof dialogues;
