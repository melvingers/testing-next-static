import {
  PuckFloatingWhatsapp,
  PuckButton,
  PuckHeading,
  PuckParagraph,
} from "@/puck/blocks";
import { UserConfig } from "./types";
import Root from "./root";

export const puckConfig: UserConfig = {
  root: Root,
  categories: {
    layout: {
      components: ["PuckButton"],
    },
    typography: {
      components: ["PuckHeading", "PuckParagraph"],
    },
    interactive: {
      components: [],
    },
    other: {
      components: ["PuckFloatingWhatsapp"],
    },
  },
  components: {
    PuckFloatingWhatsapp,
    PuckButton,
    PuckHeading,
    PuckParagraph,
  },
};

