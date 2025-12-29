import type { Config, Data, DefaultRootProps, Slot } from "@measured/puck";
import { PuckButtonProps } from "../blocks/button/button.schema";
import { PuckHeadingProps } from "../blocks/text/heading/heading.schema";
import { PuckParagraphProps } from "../blocks/text/paragraph/paragraph.schema";
import { PuckFloatingWhatsappProps } from "../blocks/floating/whatsapp/floating-whatsapp.schema";

/**
 * Branded type to prevent accidental misuse
 */
export type PageContent = Data & {
  readonly __brand: "PageContent";
};

export function asPageContent(data: Data): PageContent {
  return data as PageContent;
}

export type Components = {
  PuckButton: PuckButtonProps;
  PuckHeading: PuckHeadingProps;
  PuckParagraph: PuckParagraphProps;
  PuckFloatingWhatsapp: PuckFloatingWhatsappProps;
};

export type RootProps = DefaultRootProps & {
  content: Slot;
};

export type UserConfig = Config<
  Components,
  RootProps,
  "layout" | "typography" | "interactive" | "other"
>;

export type UserData = Data<Components, RootProps>;
