export type BlueprintVersion = "0.1";

export type ComponentType =
  | "page"
  | "container"
  | "section"
  | "navigation"
  | "hero"
  | "heading"
  | "text"
  | "button"
  | "link"
  | "image"
  | "card"
  | "grid"
  | "stack"
  | "footer";

export type ColorToken =
  | "primary"
  | "secondary"
  | "background"
  | "surface"
  | "text"
  | "muted"
  | "border"
  | "accent";

export interface BlueprintDocument {
  version: BlueprintVersion;
  page: PageDefinition;
  theme: ThemeDefinition;
  assets: AssetDefinition[];
  root: ComponentNode;
}

export interface PageDefinition {
  title?: string;
  description?: string;
  viewport?: ViewportDefinition;
}

export interface ViewportDefinition {
  width?: number;
  height?: number;
}

export interface ThemeDefinition {
  colors: Record<ColorToken, string>;
  typography: TypographyDefinition;
  spacing: SpacingDefinition;
  radius: RadiusDefinition;
  shadows: ShadowDefinition;
}

export interface TypographyDefinition {
  fontFamily?: string;
  headingWeight?: number;
  bodyWeight?: number;
  headingScale?: string;
  bodySize?: string;
  lineHeight?: string;
}

export interface SpacingDefinition {
  xs?: string;
  sm?: string;
  md?: string;
  lg?: string;
  xl?: string;
  "2xl"?: string;
}

export interface RadiusDefinition {
  sm?: string;
  md?: string;
  lg?: string;
  full?: string;
}

export interface ShadowDefinition {
  sm?: string;
  md?: string;
  lg?: string;
}

export interface AssetDefinition {
  id: string;
  type: "image" | "icon" | "font";
  source: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface ComponentNode {
  id: string;
  type: ComponentType;
  props?: ComponentProps;
  children?: ComponentNode[];
}

export type ComponentProps =
  | PageProps
  | ContainerProps
  | SectionProps
  | NavigationProps
  | HeroProps
  | HeadingProps
  | TextProps
  | ButtonProps
  | LinkProps
  | ImageProps
  | CardProps
  | GridProps
  | StackProps
  | FooterProps;

export interface PageProps {}

export interface ContainerProps {
  maxWidth?: string;
}

export interface SectionProps {
  title?: string;
  subtitle?: string;
}

export interface NavigationProps {
  logo?: string;
  items?: NavigationItem[];
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface HeroProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export interface HeadingProps {
  text: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface TextProps {
  text: string;
}

export interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  href?: string;
}

export interface LinkProps {
  label: string;
  href: string;
}

export interface ImageProps {
  assetId: string;
  alt?: string;
  aspectRatio?: string;
}

export interface CardProps {
  title?: string;
  description?: string;
  imageAssetId?: string;
}

export interface GridProps {
  columns?: number;
  gap?: string;
}

export interface StackProps {
  direction?: "row" | "column";
  gap?: string;
}

export interface FooterProps {
  copyright?: string;
}
