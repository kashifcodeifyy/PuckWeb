import { Puck, DropZone } from "@measured/puck";
import "@measured/puck/dist/index.css";

// --- 1. DATA PERSISTENCE (Save Logic) ---
const savedData = localStorage.getItem("puck-email-data");
const initialData = savedData
  ? JSON.parse(savedData)
  : { content: [], root: {} };

// --- 2. HTML GENERATOR FUNCTION ---
const generateHTML = (data) => {
  const renderItem = (item) => {
    switch (item.type) {
      case "Heading":
        return `<h1 style="text-align: ${
          item.props.textAlign || "center"
        }; color: ${item.props.color || "#000"}; font-size: ${
          item.props.fontSize || "32px"
        }; margin-top: ${item.props.marginTop || 0}px; margin-bottom: ${
          item.props.marginBottom || 20
        }px; font-family: sans-serif;">${item.props.text || "Heading"}</h1>`;
      case "Message":
        return `<p style="text-align: ${
          item.props.textAlign || "left"
        }; color: ${item.props.color || "#666"}; font-size: ${
          item.props.fontSize || "16px"
        }; padding-top: ${item.props.paddingTop || 0}px; padding-bottom: ${
          item.props.paddingBottom || 10
        }px; font-family: sans-serif; line-height: 1.6;">${
          item.props.content || ""
        }</p>`;
      case "Button":
        return `<div style="text-align: ${
          item.props.align || "center"
        }; padding: 15px 0;">
                  <a href="${
                    item.props.url || "#"
                  }" target="_blank" style="background-color: ${
          item.props.backgroundColor || "#007bff"
        }; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold; font-family: sans-serif;">${
          item.props.label || "Click Here"
        }</a>
                </div>`;
      case "EmailImage":
        return `<div style="text-align: center; padding: 20px 0;">
                  <img src="${
                    item.props.url || "https://via.placeholder.com/200"
                  }" alt="${item.props.alt || ""}" style="max-width: ${
          item.props.maxWidth || 200
        }px; height: auto; display: inline-block;" />
                </div>`;
      case "Spacer":
        return `<div style="height: ${item.props.height || 20}px;"></div>`;
      case "Container":
        const containerItems =
          data.zones?.[`${item.props.id}:my-content-area`] || [];
        const containerContent = containerItems.map(renderItem).join("");
        return `<table width="600" align="center" bgcolor="${
          item.props.backgroundColor || "#ffffff"
        }" style="margin: 0 auto; padding: ${
          item.props.padding || 40
        }px; border-radius: 8px;"><tr><td>${containerContent}</td></tr></table>`;
      case "Columns":
        const count = parseInt(item.props.count) || 2;
        const width = (100 / count).toFixed(2); // Har column ki width calculate karega

        let columnCells = "";
        for (let i = 1; i <= count; i++) {
          const zoneItems = data.zones?.[`${item.props.id}:column-${i}`] || [];
          const zoneHtml = zoneItems.map(renderItem).join("");
          columnCells += `<td width="${width}%" valign="top" style="padding: 10px;">${zoneHtml}</td>`;
        }

        return `<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 20px 0;">
                      <tr>${columnCells}</tr>
                    </table>`;
      case "List":
        const listItemsHtml =
          item.props.items
            ?.map(
              (it) => `<li style="margin-bottom: 8px;">${it.title || ""}</li>`
            )
            .join("") || "";

        return `
    <ul style="color: ${
      item.props.color || "#666666"
    }; font-family: sans-serif; padding-left: 20px;">
      ${listItemsHtml}
    </ul>`;
      default:
        return "";
    }
  };

  const finalHTML = `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head><body style="background-color: #f4f4f4; margin: 0; padding: 40px 0; font-family: sans-serif;">${data.content
    .map(renderItem)
    .join("")}</body></html>`;
  const blob = new Blob([finalHTML], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "email-template.html";
  a.click();
};

// --- 3. CONFIGURATION ---
const config = {
  root: {
    render: ({ children }) => (
      <div
        style={{
          backgroundColor: "#f4f4f4",
          minHeight: "100vh",
          padding: "40px 0",
        }}
      >
        {children}
      </div>
    ),
  },

  components: {
    Container: {
      fields: {
        backgroundColor: { type: "text", label: "BG Color" },
        padding: { type: "number", label: "Padding (px)", defaultValue: 40 },
      },
      render: ({ backgroundColor, padding }) => (
        <div
          style={{
            padding: `${padding}px`,
            maxWidth: "600px",
            margin: "0 auto",
            backgroundColor: backgroundColor || "#ffffff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <DropZone zone="my-content-area" />
        </div>
      ),
    },

    Heading: {
      fields: {
        text: { type: "text", label: "Heading Text" },
        color: { type: "text", label: "Text Color (Hex #)" },
        fontSize: {
          type: "text",
          label: "Font Size (px)",
          defaultValue: "32px",
        },
        marginTop: {
          type: "number",
          label: "Top Margin (px)",
          defaultValue: 0,
        },
        marginBottom: {
          type: "number",
          label: "Bottom Margin (px)",
          defaultValue: 20,
        },
        textAlign: {
          type: "radio",
          label: "Align",
          options: [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
      },
      render: (props) => (
        <h1
          style={{
            color: props.color || "#000",
            fontSize: props.fontSize || "32px",
            marginTop: `${props.marginTop}px`,
            marginBottom: `${props.marginBottom}px`,
            textAlign: props.textAlign || "center",
            fontFamily: "sans-serif",
          }}
        >
          {props.text || "Heading Here"}
        </h1>
      ),
    },
    Message: {
      fields: {
        content: { type: "textarea", label: "Paragraph Content" },
        color: { type: "text", label: "Text Color (Hex #)" },
        fontSize: {
          type: "text",
          label: "Font Size (px)",
          defaultValue: "16px",
        },
        paddingTop: {
          type: "number",
          label: "Top Padding (px)",
          defaultValue: 0,
        },
        paddingBottom: {
          type: "number",
          label: "Bottom Padding (px)",
          defaultValue: 10,
        },
        textAlign: {
          type: "radio",
          label: "Align",
          options: [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Justify", value: "justify" },
          ],
        },
      },
      render: (props) => (
        <p
          style={{
            color: props.color || "#666",
            fontSize: props.fontSize || "16px",
            paddingTop: `${props.paddingTop}px`,
            paddingBottom: `${props.paddingBottom}px`,
            textAlign: props.textAlign || "left",
            fontFamily: "sans-serif",
            lineHeight: "1.6",
            margin: "0",
          }}
        >
          {props.content || "Start typing..."}
        </p>
      ),
    },
    Spacer: {
      fields: { height: { type: "number" } },
      render: ({ height }) => <div style={{ height: `${height || 20}px` }} />,
    },
    Button: {
      fields: {
        label: { type: "text", label: "Button Text" },
        url: { type: "text", label: "Link URL" },
        backgroundColor: { type: "text", label: "BG Color (Hex)" },
        align: {
          type: "radio",
          options: [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
      },
      render: (props) => (
        <div style={{ textAlign: props.align || "center", padding: "15px 0" }}>
          <a
            href={props.url || "#"}
            target="_blank"
            style={{
              backgroundColor: props.backgroundColor || "#007bff",
              color: "#ffffff",
              padding: "12px 24px",
              textDecoration: "none",
              borderRadius: "5px",
              display: "inline-block",
              fontWeight: "bold",
              fontFamily: "sans-serif",
            }}
          >
            {props.label || "Click Here"}
          </a>
        </div>
      ),
    },
    EmailImage: {
      fields: {
        url: { type: "text", label: "Image URL" },
        alt: { type: "text", label: "Description" },
        maxWidth: { type: "number", label: "Max Width", defaultValue: 200 },
      },
      render: ({ url, alt, maxWidth }) => (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <img
            src={
              url || "https://via.placeholder.com/200x100?text=Paste+Image+Link"
            }
            alt={alt || "Image"}
            style={{
              maxWidth: `${maxWidth}px`,
              height: "auto",
              display: "inline-block",
            }}
          />
        </div>
      ),
    },
    SocialIcons: {
      fields: {
        facebook: { type: "text", label: "Facebook URL" },
        instagram: { type: "text", label: "Instagram URL" },
        twitter: { type: "text", label: "Twitter URL" },
        align: {
          type: "radio",
          label: "Alignment",
          options: [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
      },
      render: ({ facebook, instagram, twitter, align }) => {
        const iconStyle = { width: "32px", height: "32px", margin: "0 10px" };
        return (
          <div style={{ textAlign: align || "center", padding: "20px 0" }}>
            {facebook && (
              <a href={facebook} target="_blank">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/124/124010.png"
                  style={iconStyle}
                  alt="FB"
                />
              </a>
            )}
            {instagram && (
              <a href={instagram} target="_blank">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/174/174855.png"
                  style={iconStyle}
                  alt="IG"
                />
              </a>
            )}
            {twitter && (
              <a href={twitter} target="_blank">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/124/124021.png"
                  style={iconStyle}
                  alt="TW"
                />
              </a>
            )}
          </div>
        );
      },
    },
    Columns: {
      fields: {
        count: {
          type: "select",
          label: "Number of Columns",
          options: [
            { label: "2 Columns", value: "2" },
            { label: "4 Columns", value: "4" },
            { label: "6 Columns", value: "6" },
          ],
          defaultValue: "2",
        },
      },
      render: ({ count }) => {
        const columnCount = parseInt(count);
        // Jitne columns select honge, utne DropZones ban jayenge
        const columns = Array.from({ length: columnCount }, (_, i) => i + 1);

        return (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${columnCount}, 1fr)`,
              gap: "15px",
              padding: "20px 0",
              width: "100%",
            }}
          >
            {columns.map((num) => (
              <div key={num} style={{ minWidth: "0" }}>
                <DropZone zone={`column-${num}`} />
              </div>
            ))}
          </div>
        );
      },
    },
    Flex: {
      render: () => (
        <div style={{ display: "flex", gap: "20px", padding: "10px" }}>
          <div style={{ flex: 1 }}>
            <DropZone zone="left" />
          </div>
          <div style={{ flex: 1 }}>
            <DropZone zone="right" />
          </div>
        </div>
      ),
    },
    List: {
      fields: {
        items: {
          type: "array",
          label: "List Items",
          getItemSummary: (item) => item.title || "List Item",
          fields: {
            title: {
              type: "text",
              label: "Item Text",
            },
          },
          // Default items taake Canvas par khali nazar na aaye
          defaultContents: [
            { title: "Point number one" },
            { title: "Point number two" },
          ],
        },
        color: {
          type: "text",
          label: "Text Color (Hex)",
          defaultValue: "#666666",
        },
      },
      render: ({ items, color }) => {
        return (
          <ul
            style={{
              color: color || "#666",
              fontFamily: "Arial, sans-serif",
              paddingLeft: "25px",
              marginTop: "10px",
              marginBottom: "10px",
            }}
          >
            {(items || []).map((item, i) => (
              <li key={i} style={{ marginBottom: "8px" }}>
                {item.title || "New List Item"}
              </li>
            ))}
          </ul>
        );
      },
    },
  },
};

// --- 4. EDITOR COMPONENT ---
export function Editor() {
  return (
    <div style={{ height: "100vh" }}>
      <Puck
        config={config}
        data={initialData}
        // Mobile aur Desktop icons ke liye viewports property
        viewports={[
          { width: 375, height: "auto", label: "Mobile", icon: "Smartphone" },
          { width: 1024, height: "auto", label: "Desktop", icon: "Monitor" },
        ]}
        onPublish={(data) => {
          localStorage.setItem("puck-email-data", JSON.stringify(data));
          generateHTML(data);
          alert("Design Saved & Downloaded!");
        }}
        headerActions={[
          <button
            key="export"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("puck-publish"))
            }
            style={{
              backgroundColor: "#28a745",
              color: "white",
              padding: "8px 16px",
              borderRadius: "5px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              marginRight: "10px",
            }}
          >
            Save & Export HTML
          </button>,
        ]}
      />
    </div>
  );
}
