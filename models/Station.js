import mongoose from "mongoose";
import { STATION_BANDS, STATION_STATUS } from "@/lib/options";

const stationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Enter the station name"],
      trim: true,
      unique: true,
      maxlength: [60, "Name can be at most 60 characters"],
    },
    country: {
      type: String,
      required: [true, "Enter the country"],
      trim: true,
      maxlength: [60, "Country can be at most 60 characters"],
    },
    latitude: {
      type: Number,
      required: [true, "Enter the latitude"],
      min: [-90, "Latitude must be between -90 and 90"],
      max: [90, "Latitude must be between -90 and 90"],
    },
    longitude: {
      type: Number,
      required: [true, "Enter the longitude"],
      min: [-180, "Longitude must be between -180 and 180"],
      max: [180, "Longitude must be between -180 and 180"],
    },
    band: {
      type: String,
      required: [true, "Choose a band"],
      enum: { values: STATION_BANDS, message: "Choose a valid band" },
    },
    status: {
      type: String,
      enum: { values: STATION_STATUS, message: "Choose a valid status" },
      default: "Online",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Station || mongoose.model("Station", stationSchema);
