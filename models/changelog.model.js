import mongoose from "mongoose";

const changelogSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    tag: { type: String, required: true },
    category: {
      type: String,
      enum: ["UI/UX", "AI", "Frontend", "Backend", "Date Extension"],
      required: true,
    },
    title: { type: String, required: true },

    short_description: { type: String, required: true },
    long_description: { type: String, required: true },


    reason: { type: String, default: "" },
    final_date: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Changelog", changelogSchema);
