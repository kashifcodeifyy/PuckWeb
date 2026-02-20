import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  // 1. Form Input Data
  studentData: {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number },
    course: { type: String },
  },

  // 2. Design Data (Puck Editor JSON)
  designCode: {
    type: Object,
    required: true,
  },

  // 3. Unique Slug (Next.js mein page pehchanne ke liye)
  slug: {
    type: String,
    default: "student-profile-page",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Student", studentSchema);
