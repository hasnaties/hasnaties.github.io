/** Data model for the hand-drawn architecture diagrams (rendered by DiagramSvg.astro). */
export type DNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** One or two label lines */
  lines: string[];
  /** Step numbers in which this node is highlighted */
  steps: number[];
};

export type DEdge = {
  from: string;
  to: string;
  steps: number[];
  /** Animated dot along this edge */
  flow?: boolean;
};

export type DGroup = { x: number; y: number; w: number; h: number; label: string };

export type DiagramData = {
  id: string;
  width: number;
  height: number;
  title: string;
  desc: string;
  nodes: DNode[];
  edges: DEdge[];
  groups: DGroup[];
  /** Numbered step list under the figure (step number → label) */
  steps: { n: number; label: string }[];
  /** Extra, unnumbered notes under the step list */
  notes?: string[];
  caption: string;
};
