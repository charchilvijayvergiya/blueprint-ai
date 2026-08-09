import type {
  BlueprintDocument,
  ComponentNode,
  ComponentProps,
} from "@blueprint-ai/schema";
import type { CSSProperties, ReactNode } from "react";

function getProps(node: ComponentNode): ComponentProps | undefined {
  return node.props;
}

function renderChildren(
  node: ComponentNode,
  document: BlueprintDocument,
): ReactNode {
  return node.children?.map((child) => (
    <BlueprintNode
      key={child.id}
      node={child}
      document={document}
    />
  ));
}

function BlueprintNode({
  node,
  document,
}: {
  node: ComponentNode;
  document: BlueprintDocument;
}) {
  const props = getProps(node);
  const { theme } = document;

  const colors = theme.colors;
  const spacing = theme.spacing;
  const radius = theme.radius;
  const shadows = theme.shadows;
  const typography = theme.typography;

  switch (node.type) {
    case "page":
      return (
        <main
          style={{
            minHeight: "100vh",
            background: colors.background,
            color: colors.text,
            fontFamily: typography.fontFamily ?? "Arial, sans-serif",
            fontSize: typography.bodySize ?? "16px",
            lineHeight: typography.lineHeight ?? "1.5",
          }}
        >
          {renderChildren(node, document)}
        </main>
      );

    case "container": {
      const maxWidth =
        props && "maxWidth" in props && props.maxWidth
          ? props.maxWidth
          : "1200px";

      return (
        <div
          style={{
            width: "100%",
            maxWidth,
            margin: "0 auto",
            padding: `0 ${spacing.md ?? "16px"}`,
          }}
        >
          {renderChildren(node, document)}
        </div>
      );
    }

    case "navigation":
      return (
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: spacing.md ?? "16px",
            padding: `${spacing.md ?? "16px"} ${spacing.xl ?? "32px"}`,
            background: colors.surface,
            borderBottom: `1px solid ${colors.border}`,
          }}
        >
          {props && "logo" in props && props.logo ? (
            <strong
              style={{
                fontSize: "18px",
                fontWeight: typography.headingWeight ?? 700,
              }}
            >
              {props.logo}
            </strong>
          ) : null}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: spacing.md ?? "16px",
            }}
          >
            {props && "items" in props
              ? props.items?.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    style={{
                      color: colors.text,
                      textDecoration: "none",
                    }}
                  >
                    {item.label}
                  </a>
                ))
              : null}
          </div>

          {renderChildren(node, document)}
        </nav>
      );

    case "hero":
      return (
        <header
          style={{
            padding: `${spacing["2xl"] ?? "48px"} ${spacing.md ?? "16px"}`,
            textAlign: "center",
            background: colors.background,
          }}
        >
          {props && "eyebrow" in props && props.eyebrow ? (
            <div
              style={{
                display: "inline-block",
                marginBottom: spacing.sm ?? "8px",
                padding: `${spacing.xs ?? "4px"} ${spacing.sm ?? "8px"}`,
                border: `1px solid ${colors.border}`,
                borderRadius: radius.full ?? "9999px",
                color: colors.muted,
                fontSize: "13px",
              }}
            >
              {props.eyebrow}
            </div>
          ) : null}

          {props && "heading" in props && props.heading ? (
            <h1
              style={{
                margin: 0,
                color: colors.text,
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                lineHeight: "1.05",
                fontWeight: typography.headingWeight ?? 700,
              }}
            >
              {props.heading}
            </h1>
          ) : null}

          {props && "description" in props && props.description ? (
            <p
              style={{
                maxWidth: "700px",
                margin: `${spacing.lg ?? "24px"} auto 0`,
                color: colors.muted,
                fontSize: typography.bodySize ?? "16px",
              }}
            >
              {props.description}
            </p>
          ) : null}

          {renderChildren(node, document)}
        </header>
      );

    case "section":
      return (
        <section
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            padding: `${spacing["2xl"] ?? "48px"} ${
              spacing.md ?? "16px"
            }`,
          }}
        >
          {props && "title" in props && props.title ? (
            <h2
              style={{
                margin: 0,
                color: colors.text,
                fontSize: "28px",
                fontWeight: typography.headingWeight ?? 700,
              }}
            >
              {props.title}
            </h2>
          ) : null}

          {props && "subtitle" in props && props.subtitle ? (
            <p
              style={{
                marginTop: spacing.sm ?? "8px",
                color: colors.muted,
              }}
            >
              {props.subtitle}
            </p>
          ) : null}

          {renderChildren(node, document)}
        </section>
      );

    case "heading": {
      const level =
        props && "level" in props && props.level ? props.level : 2;

      const text =
        props && "text" in props
          ? props.text
          : "";

      const headingStyle: CSSProperties = {
        color: colors.text,
        fontWeight: typography.headingWeight ?? 700,
      };

      switch (level) {
        case 1:
          return <h1 style={headingStyle}>{text}</h1>;
        case 2:
          return <h2 style={headingStyle}>{text}</h2>;
        case 3:
          return <h3 style={headingStyle}>{text}</h3>;
        case 4:
          return <h4 style={headingStyle}>{text}</h4>;
        case 5:
          return <h5 style={headingStyle}>{text}</h5>;
        case 6:
          return <h6 style={headingStyle}>{text}</h6>;
      }
    }

    case "text":
      return (
        <p
          style={{
            color: colors.text,
            fontWeight: typography.bodyWeight ?? 400,
          }}
        >
          {props && "text" in props ? props.text : ""}
          {renderChildren(node, document)}
        </p>
      );

    case "button": {
      const variant =
        props && "variant" in props && props.variant
          ? props.variant
          : "primary";

      const buttonStyles: CSSProperties = {
        display: "inline-block",
        marginTop: spacing.lg ?? "24px",
        padding: `${spacing.sm ?? "8px"} ${spacing.lg ?? "24px"}`,
        borderRadius: radius.md ?? "8px",
        border: "none",
        fontSize: "14px",
        fontWeight: 600,
        cursor: "pointer",
        textDecoration: "none",
      };

      if (variant === "primary") {
        buttonStyles.background = colors.primary;
        buttonStyles.color = colors.background;
      } else if (variant === "secondary") {
        buttonStyles.background = colors.secondary;
        buttonStyles.color = colors.background;
      } else if (variant === "outline") {
        buttonStyles.background = "transparent";
        buttonStyles.color = colors.text;
        buttonStyles.border = `1px solid ${colors.border}`;
      } else {
        buttonStyles.background = "transparent";
        buttonStyles.color = colors.text;
      }

      const label =
        props && "label" in props ? props.label : "Button";

      if (props && "href" in props && props.href) {
        return (
          <a href={props.href} style={buttonStyles}>
            {label}
          </a>
        );
      }

      return (
        <button type="button" style={buttonStyles}>
          {label}
        </button>
      );
    }

    case "link":
      return (
        <a
          href={props && "href" in props ? props.href : "#"}
          style={{
            color: colors.accent,
            textDecoration: "none",
          }}
        >
          {props && "label" in props ? props.label : "Link"}
        </a>
      );

    case "image":
      return (
        <div
          style={{
            overflow: "hidden",
            borderRadius: radius.md ?? "8px",
            background: colors.surface,
          }}
        >
          {props && "assetId" in props ? (
            <span>Image: {props.assetId}</span>
          ) : null}
        </div>
      );

    case "card":
      return (
        <article
          style={{
            padding: spacing.lg ?? "24px",
            background: colors.surface,
            border: `1px solid ${colors.border}`,
            borderRadius: radius.lg ?? "16px",
            boxShadow: shadows.sm ?? "none",
          }}
        >
          {props && "title" in props && props.title ? (
            <h3
              style={{
                margin: 0,
                color: colors.text,
                fontWeight: typography.headingWeight ?? 700,
              }}
            >
              {props.title}
            </h3>
          ) : null}

          {props && "description" in props && props.description ? (
            <p style={{ color: colors.muted }}>
              {props.description}
            </p>
          ) : null}

          {renderChildren(node, document)}
        </article>
      );

    case "grid":
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${
              props && "columns" in props && props.columns
                ? props.columns
                : 1
            }, minmax(0, 1fr))`,
            gap:
              props && "gap" in props && props.gap
                ? props.gap
                : spacing.md ?? "16px",
          }}
        >
          {renderChildren(node, document)}
        </div>
      );

    case "stack":
      return (
        <div
          style={{
            display: "flex",
            flexDirection:
              props &&
              "direction" in props &&
              props.direction === "row"
                ? "row"
                : "column",
            gap:
              props && "gap" in props && props.gap
                ? props.gap
                : spacing.md ?? "16px",
          }}
        >
          {renderChildren(node, document)}
        </div>
      );

    case "footer":
      return (
        <footer
          style={{
            padding: spacing.xl ?? "32px",
            textAlign: "center",
            background: colors.surface,
            borderTop: `1px solid ${colors.border}`,
            color: colors.muted,
          }}
        >
          {props && "copyright" in props ? props.copyright : null}
          {renderChildren(node, document)}
        </footer>
      );

    default:
      return null;
  }
}

export function BlueprintRenderer({
  document,
}: {
  document: BlueprintDocument;
}) {
  return (
    <BlueprintNode
      node={document.root}
      document={document}
    />
  );
}