import { LevelDescription } from "../lib/LevelDescription";
import { LevelMap } from "../lib/LevelMap";
import { ONE_SECOND } from "../lib/Time";
import { TimeNumber } from "../types/Numbers";
import { IngredientType } from "./ingredients";

export const LEVELS: readonly LevelDescription[] = [
  new LevelDescription({
    cookingStationTransitions: new Map([]),
    levelMap: LevelMap.fromStringRepresentation(`
        0000000000000000
        0111112112111110
        0200000000000020
        04000005000x0060
        0200000000000020
        0100000000000010
        0111121728111110
        0000000000000000
      `),
    levelTime: (5 * ONE_SECOND) as TimeNumber,
    name: "Level 1",
    numberOfOrders: 3,
    prepareStationTransitions: new Map([
      [IngredientType.Blueberry, IngredientType.CutBlueberry],
    ]),
    recipes: [
      {
        ingredients: new Set([
          IngredientType.CutBlueberry,
          IngredientType.Jelly,
        ]),
        label: "Blueberry Jelly",
        result: IngredientType.BlueberryJelly,
      },
    ],
    supplyStationChoices: [IngredientType.Blueberry, IngredientType.Jelly],
  }),
  new LevelDescription({
    cookingStationTransitions: new Map([
      [IngredientType.Rice, IngredientType.RiceCooked],
      [IngredientType.Egg, IngredientType.EggCooked],
    ]),
    levelMap: LevelMap.fromStringRepresentation(`
        0000000000000000
        0111111111111110
        0100000000000010
        0104003000000010
        01000010000x0010
        0100001000000010
        0102181711200010
        0100001000000010
        0106003000005010
        0100000000000010
        0111111111111110
        0000000000000000
      `),
    levelTime: (30 * ONE_SECOND) as TimeNumber,
    name: "Level 2",
    numberOfOrders: 3,
    prepareStationTransitions: new Map([
      [IngredientType.Blueberry, IngredientType.CutBlueberry],
      [IngredientType.Strawberry, IngredientType.CutStrawberry],
    ]),
    recipes: [
      {
        ingredients: new Set([
          IngredientType.CutBlueberry,
          IngredientType.Jelly,
        ]),
        label: "Blueberry Jelly",
        result: IngredientType.BlueberryJelly,
      },
      {
        ingredients: new Set([
          IngredientType.CutStrawberry,
          IngredientType.Jelly,
        ]),
        label: "Strawberry Jelly",
        result: IngredientType.StrawberryJelly,
      },
      {
        ingredients: new Set([
          IngredientType.EggCooked,
          IngredientType.RiceCooked,
          IngredientType.Pot,
        ]),
        label: "Egg Fried Rice",
        result: IngredientType.EggFriedRice,
      },
    ],
    supplyStationChoices: [
      IngredientType.Blueberry,
      IngredientType.Strawberry,
      IngredientType.Jelly,
      IngredientType.Rice,
      IngredientType.Egg,
      IngredientType.Pot,
    ],
  }),
  new LevelDescription({
    cookingStationTransitions: new Map([
      [IngredientType.Rice, IngredientType.RiceCooked],
      [IngredientType.Egg, IngredientType.EggCooked],
    ]),
    levelMap: LevelMap.fromStringRepresentation(`
        0000000000000000
        0111111111871110
        0100000000000010
        0104000300000010
        0100000100000010
        0100000100000010
        0102111111120010
        0100000100000010
        0106000300000510
        0100x00000000010
        0111111111111110
        0000000000000000
      `),
    levelTime: (30 * ONE_SECOND) as TimeNumber,
    name: "Level 3",
    numberOfOrders: 3,
    prepareStationTransitions: new Map([
      [IngredientType.Blueberry, IngredientType.CutBlueberry],
      [IngredientType.Strawberry, IngredientType.CutStrawberry],
    ]),
    recipes: [
      {
        ingredients: new Set([
          IngredientType.CutBlueberry,
          IngredientType.Jelly,
        ]),
        label: "Blueberry Jelly",
        result: IngredientType.BlueberryJelly,
      },
      {
        ingredients: new Set([
          IngredientType.CutStrawberry,
          IngredientType.Jelly,
        ]),
        label: "Strawberry Jelly",
        result: IngredientType.StrawberryJelly,
      },
      {
        ingredients: new Set([
          IngredientType.EggCooked,
          IngredientType.RiceCooked,
          IngredientType.Pot,
        ]),
        label: "Egg Fried Rice",
        result: IngredientType.EggFriedRice,
      },
    ],
    supplyStationChoices: [
      IngredientType.Blueberry,
      IngredientType.Strawberry,
      IngredientType.Jelly,
      IngredientType.Rice,
      IngredientType.Egg,
      IngredientType.Pot,
    ],
  }),
  new LevelDescription({
    cookingStationTransitions: new Map([
      [IngredientType.Rice, IngredientType.RiceCooked],
      [IngredientType.Egg, IngredientType.EggCooked],
    ]),
    levelMap: LevelMap.fromStringRepresentation(`
        0000000000000000
        0111111111111110
        0100000000000010
        0100811511110010
        0100000000030010
        0100100000020010
        0100200x00010010
        0100300100000010
        0100111411170010
        0100000000000010
        0111111611111110
        0000000000000000
        `),
    levelTime: (30 * ONE_SECOND) as TimeNumber,
    name: "Level 4",
    numberOfOrders: 3,
    prepareStationTransitions: new Map([
      [IngredientType.Blueberry, IngredientType.CutBlueberry],
      [IngredientType.Strawberry, IngredientType.CutStrawberry],
    ]),
    recipes: [
      {
        ingredients: new Set([
          IngredientType.CutBlueberry,
          IngredientType.Jelly,
        ]),
        label: "Blueberry Jelly",
        result: IngredientType.BlueberryJelly,
      },
      {
        ingredients: new Set([
          IngredientType.CutStrawberry,
          IngredientType.Jelly,
        ]),
        label: "Strawberry Jelly",
        result: IngredientType.StrawberryJelly,
      },
      {
        ingredients: new Set([
          IngredientType.EggCooked,
          IngredientType.RiceCooked,
          IngredientType.Pot,
        ]),
        label: "Egg Fried Rice",
        result: IngredientType.EggFriedRice,
      },
    ],
    supplyStationChoices: [
      IngredientType.Blueberry,
      IngredientType.Strawberry,
      IngredientType.Jelly,
      IngredientType.Rice,
      IngredientType.Egg,
      IngredientType.Pot,
    ],
  }),
  new LevelDescription({
    cookingStationTransitions: new Map([
      [IngredientType.Rice, IngredientType.RiceCooked],
      [IngredientType.Egg, IngredientType.EggCooked],
    ]),
    levelMap: LevelMap.fromStringRepresentation(`
        0000000000000000
        0112111111813110
        0100000000000010
        0100000000000010
        0100000000000010
        0400000000000050
        01000000x0000010
        0100000000000010
        0100000000000010
        0100000000000010
        0113111611172110
        0000000000000000
        `),
    levelTime: (30 * ONE_SECOND) as TimeNumber,
    name: "Level 5",
    numberOfOrders: 3,
    prepareStationTransitions: new Map([
      [IngredientType.Blueberry, IngredientType.CutBlueberry],
      [IngredientType.Strawberry, IngredientType.CutStrawberry],
    ]),
    recipes: [
      {
        ingredients: new Set([
          IngredientType.CutBlueberry,
          IngredientType.Jelly,
        ]),
        label: "Blueberry Jelly",
        result: IngredientType.BlueberryJelly,
      },
      {
        ingredients: new Set([
          IngredientType.CutStrawberry,
          IngredientType.Jelly,
        ]),
        label: "Strawberry Jelly",
        result: IngredientType.StrawberryJelly,
      },
      {
        ingredients: new Set([
          IngredientType.EggCooked,
          IngredientType.RiceCooked,
          IngredientType.Pot,
        ]),
        label: "Egg Fried Rice",
        result: IngredientType.EggFriedRice,
      },
    ],
    supplyStationChoices: [
      IngredientType.Blueberry,
      IngredientType.Strawberry,
      IngredientType.Jelly,
      IngredientType.Rice,
      IngredientType.Egg,
      IngredientType.Pot,
    ],
  }),
];
