// Everything in the park. Edit this file to move, add or remove things.
//
// Coordinates: [x, z] on the ground. x = left/right, z = towards/away from the camera
// (bigger z = closer to the camera). The park centre is [0, 0].

import type { ModelPath } from "./types";
import type { DialogueId } from "./dialogue";
import type { PersonId } from "./dialogue/farewells";

export type SceneObject = {
  /** Unique name for this object */
  id: string;
  /** Shown in the dialogue name tag and the talk prompt */
  name: string;
  model: ModelPath;
  position: [x: number, z: number];
  /** Height in metres. The model is scaled to this, whatever size the file is. */
  height: number;
  /** Turn the model, in degrees. Use if a model faces the wrong way. 0 = facing the camera. */
  rotationY?: number;
  /** If true, the player can't walk through it. */
  solid?: boolean;
  /** Size of the solid area and talk range, in metres. Default 0.5. */
  radius?: number;
  /** Which dialogue file to use. Leave out for decoration. */
  dialogue?: DialogueId;
  /** Word in the prompt, e.g. "Talk" or "Read". Default "Talk". */
  verb?: string;
  /** If true, turns to face the player while talking (for characters). */
  turnToTalk?: boolean;
};

export const world = {
  /** Width and depth of the walkable park, in metres */
  size: 48,
  groundColor: "#8fd16a",
  skyColor: "#fbe3c4",
  /** Light colours and brightness */
  sunColor: "#ffcf8f",
  sunIntensity: 2.2,
  skyLightColor: "#ffe6c2",
  groundLightColor: "#7a6a3a",
  skyLightIntensity: 2.2,
};

export const player = {
  model: "/models/cat.glb" as ModelPath,
  height: 1.1,
  /** Metres per second */
  speed: 4,
  start: [0, 3] as [number, number],
  /** Extra degrees to turn the model if it faces the wrong way */
  rotationY: 0,
};

/**
 * A person standing in the park. `file` is their model in public/models (without .glb)
 * and also picks their dialogue in dialogue/farewells.ts.
 */
function person(file: PersonId, position: [number, number], rotationY = 0, name?: string): SceneObject {
  const fallback = file.replace(/\d+$/, "");
  return {
    id: file,
    name: name ?? fallback.charAt(0).toUpperCase() + fallback.slice(1),
    model: `/models/${file}.glb`,
    position,
    height: 1.32,
    rotationY,
    solid: true,
    radius: 0.4,
    dialogue: file,
    turnToTalk: true,
  };
}

/** A tree. Solid, not talkable. */
function tree(position: [number, number], height = 3.2): SceneObject {
  const [x, z] = position;
  return { id: `tree_${x}_${z}`, name: "Tree", model: "/models/tree.glb", position, height, solid: true, radius: 0.5 };
}

export const objects: SceneObject[] = [
  {
    id: "signpost",
    name: "Signpost",
    model: "/models/signpost.glb",
    position: [-2.5, 0.5],
    height: 1.4,
    rotationY: 20,
    solid: true,
    radius: 0.4,
    dialogue: "signpost",
    verb: "Read",
  },

  { id: "tree1", name: "Tree", model: "/models/tree.glb", position: [-12, -10], height: 3.2, solid: true, radius: 0.5 },
  { id: "tree2", name: "Tree", model: "/models/tree.glb", position: [10, -12], height: 3.6, solid: true, radius: 0.5 },
  { id: "tree3", name: "Tree", model: "/models/tree.glb", position: [14, 4], height: 3, solid: true, radius: 0.5 },
  { id: "tree4", name: "Tree", model: "/models/tree.glb", position: [-14, 8], height: 3.4, solid: true, radius: 0.5 },
  { id: "tree5", name: "Tree", model: "/models/tree.glb", position: [0, -16], height: 3.2, solid: true, radius: 0.5 },

  // tree([x, z], height)
  tree([19, -1.5], 3.3),
  tree([13, -18.5], 3.1),
  tree([-18.5, 14], 3.5),
  tree([21, 7], 3.4),
  tree([-15.5, -22], 3.3),
  tree([-20, -14], 3.0),
  tree([-21, -1.5], 3.2),
  tree([15.5, 1], 3.4),
  tree([-4.5, 9.5], 3.3),
  tree([-10, 22.5], 3.8),
  tree([15.5, 9.5], 3.1),
  tree([-4.5, 15.5], 3.2),
  tree([21.5, -4.5], 2.9),
  tree([6, 12.5], 3.1),
  tree([-18.5, -7.5], 3.8),
  tree([-11.5, -18], 2.9),
  tree([13.5, -14.5], 3.4),
  tree([-2.5, -14], 3.5),
  tree([-17.5, -3.5], 3.0),
  tree([13.5, -9], 3.7),
  tree([-18.5, 3.5], 3.0),
  tree([4.5, -6], 3.3),
  tree([-14.5, -15.5], 3.7),
  tree([20, -13.5], 3.8),
  tree([-3.5, -18], 2.8),
  tree([-12, 2.5], 3.7),
  tree([5, -10], 3.7),
  tree([-10.5, -2.5], 2.9),
  tree([-14.5, -6], 3.4),
  tree([17.5, 21.5], 3.5),

  // person(model file name, [x, z], turn in degrees, optional display name)
  person("adee", [-22, 18.5], -90),
  person("asyraf", [1.5, -7.5], 90),
  person("avi", [8, 6], 135),
  person("carol", [-11.5, -5.5], 90),
  person("eva", [8.5, -19.5], 45),
  person("geraldine", [-1.5, 18.5], 90),
  person("hanie", [-16.5, 0.5], 135),
  person("ira2", [3.5, 18], 135),
  person("isobel", [-5.5, -7], 135),
  person("izza", [-7.5, -15.5], -90),
  person("izzat", [19, 2.5], 90),
  person("kelvin", [16.5, -19.5], -90),
  person("kevin", [-7.5, 1.5], 45),
  person("marcus", [-11.5, 18], 0),
  person("mark", [6, 0.5], 0),
  person("martin", [8.5, 19.5], -45),
  person("nick", [13, 16.5], -135),
  person("rachel", [-18.5, 22], -90),
  person("rashid", [6, -15.5], 0),
  person("roberta", [18.5, 17], 135),
  person("sofia", [2.5, -1], 0),
  person("syafiq", [-21.5, -11], -135),
  person("wantze", [-22, 5], -90, "Wan Tze"),
  person("xinle", [10.5, -0.5], 90),
];
