import type {
  BlueprintDocument,
  ComponentNode,
  ComponentProps,
} from "@blueprint-ai/schema";
import type { ReactNode } from "react";

function getProps(node: ComponentNode): ComponentProps | undefined {
  return node.props;
}

function renderChildren(node: ComponentNode): ReactNode {
  return node.children?.map((child) => (
    <BlueprintNode key={child.id} node={child} />
  ));
}

function BlueprintNode({ node }: { node: ComponentNode }) {
  const props = getProps(node);

  switch (node.type) {
    case "page":
      return <main>{renderChildren(node)}</main>;

    case "container": {
       const maxWidth =
        props && "maxWidth" in props
          ? props.maxWidth
          : "1200px";

        return (
          <div
            style={{
              maxWidth,
              margin: "0 auto",
             }}
          >
            {renderChildren(node)}
          </div>
        );
      }

    case "section":
      return (
        <section>
          {props && "title" in props && props.title ? (
            <h2>{props.title}</h2>
          ) : null}

          {props && "subtitle" in props && props.subtitle ? (
            <p>{props.subtitle}</p>
          ) : null}

          {renderChildren(node)}
        </section>
      );

    case "navigation":
      return (
        <nav>
          {props && "logo" in props && props.logo ? (
            <strong>{props.logo}</strong>
          ) : null}

          {props && "items" in props
            ? props.items?.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))
            : null}

          {renderChildren(node)}
        </nav>
      );

    case "hero":
      return (
        <header>
          {props && "eyebrow" in props && props.eyebrow ? (
            <span>{props.eyebrow}</span>
          ) : null}

          {props && "heading" in props && props.heading ? (
            <h1>{props.heading}</h1>
          ) : null}

          {props && "description" in props && props.description ? (
            <p>{props.description}</p>
          ) : null}

          {renderChildren(node)}
        </header>
      );

    case "heading":
      return (
        <>
          {(() => {
            const level =
              props && "level" in props && props.level
                ? props.level
                : 2;

            const text =
              props && "text" in props
                ? props.text
                : "";

            switch (level) {
              case 1:
                return <h1>{text}</h1>;
              case 2:
                return <h2>{text}</h2>;
              case 3:
                return <h3>{text}</h3>;
              case 4:
                return <h4>{text}</h4>;
              case 5:
                return <h5>{text}</h5>;
              case 6:
                return <h6>{text}</h6>;
            }
          })()}

          {renderChildren(node)}
        </>
      );

    case "text":
      return (
        <p>
          {props && "text" in props ? props.text : ""}
          {renderChildren(node)}
        </p>
      );

    case "button":
      return (
        <button type="button">
          {props && "label" in props ? props.label : "Button"}
        </button>
      );

    case "link":
      return (
        <a href={props && "href" in props ? props.href : "#"}>
          {props && "label" in props ? props.label : "Link"}
        </a>
      );

    case "image":
      return (
        <div>
          {props && "assetId" in props ? (
            <span>Image: {props.assetId}</span>
          ) : null}
        </div>
      );

    case "card":
      return (
        <article>
          {props && "title" in props && props.title ? (
            <h3>{props.title}</h3>
          ) : null}

          {props && "description" in props && props.description ? (
            <p>{props.description}</p>
          ) : null}

          {renderChildren(node)}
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
                : "1rem",
          }}
        >
          {renderChildren(node)}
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
                : "1rem",
          }}
        >
          {renderChildren(node)}
        </div>
      );

    case "footer":
      return (
        <footer>
          {props && "copyright" in props ? props.copyright : null}
          {renderChildren(node)}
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
  return <BlueprintNode node={document.root} />;
}
