export type Media =
  | { type: "image"; src: string; alt: string; width: number; height: number }
  | { type: "video"; mp4: string; webm?: string; poster: string; alt: string };

export type Cta = { label: string; href: string };

type BaseItem = {
  id: string;
  number: "01" | "02" | "03" | "04";
  title: string;
  description: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  stack?: string[];
};

export type CardsItem = BaseItem & {
  visual: { kind: "cards"; cards: { id: string; badge: string; title: string; media: Media }[] };
};
export type SplitUiItem = BaseItem & {
  visual: { kind: "split-ui"; left: Media; right: Media; controls: string[] };
};
export type MockupItem = BaseItem & {
  visual: {
    kind: "mockup";
    frame: "phone" | "window";
    content: Media;          // captura alta o bloque largo
    scrollRatio: number;     // 0–1: fracción de su altura que se recorre
    notification: { title: string; body: string };
  };
};
export type FlowItem = BaseItem & {
  visual: { kind: "flow"; nodes: { id: string; label: string; detail?: string }[] }; // 3–5 nodos
};

export type ShowcaseItems = [CardsItem, SplitUiItem, MockupItem, FlowItem];

