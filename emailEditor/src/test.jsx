StudentTable: {
    render: () => {
      const [students, setStudents] = useState([]);

      const fetchStudents = async () => {
        try {
          const res = await axios.get("http://localhost:8000/api/students");
          setStudents(res.data);
        } catch (err) {
          console.error("Error fetching students:", err);
        }
      };

      useEffect(() => {
        fetchStudents();
      }, []);

      const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
          "Kya aap waqai is student ko delete karna chahte hain?"
        );
        if (confirmDelete) {
          try {
            await axios.delete(`http://localhost:8000/api/students/${id}`);
            alert("Student deleted successfully!");
            fetchStudents(); // List ko refresh karne ke liye dobara call kiya
          } catch (err) {
            console.error("Delete error:", err);
            alert("Delete !");
          }
        }
      };

      return (
        <div
          style={{
            ...styles.card,
            width: "100%",
            maxWidth: "800px",
            marginTop: "20px",
          }}
        >
          <h3 style={styles.heading}>Registered Students</h3>
          <table border="1" style={styles.table}>
            <thead>
              <tr style={{ background: "#f3f4f6" }}>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Age</th>
                <th style={styles.th}>Course</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student) => (
                  <tr key={student._id}>
                    <td style={styles.td}>{student.name}</td>
                    <td style={styles.td}>{student.email}</td>
                    <td style={styles.td}>{student.age}</td>
                    <td style={styles.td}>{student.course}</td>
                    <td style={styles.td}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(student._id);
                          console.log("Delete button clicked!");
                        }}
                        style={{
                          background: "#ef4444",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          padding: "6px 12px",
                          fontSize: "12px",
                          pointerEvents: "all",
                          position: "relative",
                          zIndex: 9999,
                          display: inline - block,
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    style={{ textAlign: "center", padding: "20px" }}
                  >
                    No data
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      );
    },
  },

      // { type: "StudentTable", props: { id: "student-table-1" } },



      // import { Puck } from "@measured/puck";
// import axios from "axios";
// import "@measured/puck/dist/index.css";

// const config = {
//   components: {
//     StudentForm: {
//       fields: {
//         name: { type: "text" },
//         email: { type: "text" },
//         age: { type: "number" },
//         course: { type: "text" },
//       },
//       render: ({ name, email, age, course }) => {
//         const handleManualSave = async (e) => {
//           e.preventDefault();
//           e.stopPropagation();

//           console.log(" Sved...", { name, email, age, course });

//           if (!name || !email) {
//             alert("Please fill Name and Email in the sidebar!");
//             return;
//           }

//           try {
//             const response = await axios.post(
//               "http://127.0.0.1:5001/api/students",
//               {
//                 name,
//                 email,
//                 age: Number(age) || 0,
//                 course,
//               },
//               { timeout: 10000 }
//             );

//             if (response.status === 201 || response.status === 200) {
//               alert("Student Saved Successfully!");
//             }
//           } catch (err) {
//             console.error("Axios Error Details:", err.response || err.message);
//             if (err.code === "ECONNABORTED") {
//               alert(
//                 " Connection Timeout: Server is taking too long to respond."
//               );
//             } else {
//               alert(`Save Failed: ${err.message}`);
//             }
//           }
//         };

//         return (
//           <div style={styles.card}>
//             <h3 style={styles.heading}>Student Registration</h3>
//             <div style={styles.form}>
//               <div style={styles.fieldGroup}>
//                 <label style={styles.label}>Name:</label>
//                 <input
//                   style={styles.input}
//                   value={name || ""}
//                   readOnly
//                   placeholder="Set in sidebar"
//                 />
//               </div>
//               <div style={styles.fieldGroup}>
//                 <label style={styles.label}>Email:</label>
//                 <input
//                   style={styles.input}
//                   value={email || ""}
//                   readOnly
//                   placeholder="Set in sidebar"
//                 />
//               </div>
//               <div style={styles.fieldGroup}>
//                 <label style={styles.label}>Course:</label>
//                 <input
//                   style={styles.input}
//                   value={course || ""}
//                   readOnly
//                   placeholder="Set in sidebar"
//                 />
//               </div>

//               <button
//                 type="button"
//                 onMouseDown={handleManualSave}
//                 style={{
//                   ...styles.button,
//                   position: "relative",
//                   zIndex: 9999,
//                   pointerEvents: "all",
//                 }}
//               >
//                 Save Student to Database
//               </button>
//             </div>
//           </div>
//         );
//       },
//     },

//   },
// };

// const styles = {
//   card: {
//     padding: "30px",
//     background: "#ffffff",
//     borderRadius: "12px",
//     boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
//     width: "400px",
//     margin: "20px auto",
//     fontFamily: "Arial, sans-serif",
//   },
//   heading: { textAlign: "center", color: "#1e293b", marginBottom: "20px" },
//   form: { display: "flex", flexDirection: "column", gap: "15px" },
//   fieldGroup: { display: "flex", flexDirection: "column", gap: "5px" },
//   label: { fontSize: "14px", fontWeight: "600", color: "#64748b" },
//   input: {
//     padding: "12px",
//     border: "1px solid #e2e8f0",
//     borderRadius: "6px",
//     backgroundColor: "#f8fafc",
//     color: "#334155",
//   },
//   button: {
//     marginTop: "10px",
//     padding: "14px",
//     backgroundColor: "#2563eb",
//     color: "white",
//     border: "none",
//     borderRadius: "8px",
//     cursor: "pointer",
//     fontWeight: "bold",
//   },
// };

// const initialData = {
//   content: [{ type: "StudentForm", props: { id: "student-1" } }],
//   root: { props: {} },
// };

// export default function EditorPage() {
//   return (
//     <div
//       style={{
//         padding: "40px",
//         backgroundColor: "#f1f5f9",
//         minHeight: "100vh",
//       }}
//     >
//       <Puck config={config} data={initialData} />
//     </div>
//   );
// }