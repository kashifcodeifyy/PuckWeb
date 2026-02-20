import { Puck } from "@measured/puck";
import axios from "axios";
import "@measured/puck/dist/index.css";
import { Heading, StudentTable } from "./puck-components";
const config = {
  components: {
    StudentForm: {
      fields: {
        name: { type: "text" },
        email: { type: "text" },
        age: { type: "number" },
        course: { type: "text" },
      },
      render: ({ name, email, age, course }) => {
        return (
          <div style={styles.card}>
            <h3 style={styles.heading}>Student Registration</h3>
            <p
              style={{
                textAlign: "center",
                fontSize: "12px",
                color: "#94a3b8",
              }}
            >
              (Fill details in sidebar and click "Publish" to save design)
            </p>
            <div style={styles.form}>
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Name:</label>
                <div style={styles.input}>{name || "Set in sidebar"}</div>
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Email:</label>
                <div style={styles.input}>{email || "Set in sidebar"}</div>
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Course:</label>
                <div style={styles.input}>{course || "Set in sidebar"}</div>
              </div>
              {/* Button ko ab sirf visual rakha hai, asli save Publish se hoga */}
              <button
                type="button"
                disabled
                style={{
                  ...styles.button,
                  backgroundColor: "#94a3b8",
                  cursor: "not-allowed",
                }}
              >
                Data will save on Publish
              </button>
            </div>
          </div>
        );
      },
    },
    StudentTable: {
      render: () => <StudentTable />,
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
      render: (props) => <Heading {...props} />,
    },
  },
};

const styles = {
  card: {
    padding: "30px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    width: "400px",
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
  },
  heading: { textAlign: "center", color: "#1e293b", marginBottom: "10px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: "5px" },
  label: { fontSize: "14px", fontWeight: "600", color: "#64748b" },
  input: {
    padding: "12px",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    backgroundColor: "#f8fafc",
    color: "#334155",
    minHeight: "40px",
  },
  button: {
    marginTop: "10px",
    padding: "14px",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
  },
};

const initialData = {
  content: [{ type: "StudentForm", props: { id: "student-1" } }],
  root: { props: {} },
};

export default function EditorPage() {
  const handlePublish = async (data) => {
    console.log(" Puck Design Data:", data);

    const studentFormInstance = data.content.find(
      (item) => item.type === "StudentForm"
    );
    const { name, email, age, course } = studentFormInstance?.props || {};

    if (!name || !email) {
      alert(
        " Please set Name and Email in the StudentForm sidebar before publishing!"
      );
      return;
    }

    // 2. New model
    const payload = {
      studentData: {
        name,
        email,
        age: Number(age) || 0,
        course,
      },
      designCode: data, // complete design JSON
      slug: `page-${Date.now()}`, // Dynamic slug
    };

    try {
      const response = await axios.post(
        "http://127.0.0.1:5001/api/students",
        payload
      );

      if (response.status === 201 || response.status === 200) {
        alert(" Design and Student Data Saved Successfully!");
      }
    } catch (err) {
      console.error("Save Error:", err);
      alert(`Save Failed: ${err.message}`);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f1f5f9",
        minHeight: "100vh",
      }}
    >
      <Puck
        config={config}
        data={initialData}
        onPublish={handlePublish} // Publish button pe click karte hi ye chalega
      />
    </div>
  );
}
