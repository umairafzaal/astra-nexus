import mongoose from "mongoose";
import { MISSION_PRIORITY, MISSION_STATUS, MISSION_TYPES } from "@/lib/options";

const missionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Enter the mission title"],
      trim: true,
      maxlength: [100, "Title can be at most 100 characters"],
    },
    // Relationship: each mission belongs to one satellite
    satellite: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Satellite",
      required: [true, "Choose a satellite"],
    },
    type: {
      type: String,
      required: [true, "Choose a mission type"],
      enum: { values: MISSION_TYPES, message: "Choose a valid mission type" },
    },
    priority: {
      type: String,
      enum: { values: MISSION_PRIORITY, message: "Choose a valid priority" },
      default: "Medium",
    },
    status: {
      type: String,
      enum: { values: MISSION_STATUS, message: "Choose a valid status" },
      default: "Planned",
    },
    scheduledAt: { type: Date, required: [true, "Choose the date and time"] },
  },
  { timestamps: true }
);

export default mongoose.models.Mission || mongoose.model("Mission", missionSchema);
