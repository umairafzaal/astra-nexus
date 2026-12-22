import mongoose from "mongoose";
import { SATELLITE_STATUS } from "@/lib/options";
import { orbitTypeFor } from "@/lib/orbit";

const satelliteSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Enter the satellite name"],
      trim: true,
      unique: true,
      maxlength: [60, "Name can be at most 60 characters"],
    },
    operator: {
      type: String,
      required: [true, "Enter the operator"],
      trim: true,
      maxlength: [80, "Operator can be at most 80 characters"],
    },
    altitudeKm: {
      type: Number,
      required: [true, "Enter the altitude"],
      min: [160, "Altitude must be at least 160 km"],
      max: [400000, "Altitude must be at most 400000 km"],
    },
    inclinationDeg: {
      type: Number,
      required: [true, "Enter the inclination"],
      min: [0, "Inclination must be 0 or more"],
      max: [180, "Inclination must be 180 or less"],
    },
    status: {
      type: String,
      enum: { values: SATELLITE_STATUS, message: "Choose a valid status" },
      default: "Active",
    },
    // Not typed by the user. It is worked out from the altitude below.
    orbitType: { type: String, enum: ["LEO", "MEO", "GEO", "HEO"] },
  },
  { timestamps: true }
);

// Mongoose middleware: runs before every validation.
satelliteSchema.pre("validate", function () {
  if (Number.isFinite(this.altitudeKm)) this.orbitType = orbitTypeFor(this.altitudeKm);
});

export default mongoose.models.Satellite || mongoose.model("Satellite", satelliteSchema);
