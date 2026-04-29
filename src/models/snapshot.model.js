import mongoose from "mongoose";

const snapshotSchema = new mongoose.Schema({
    date: String,
    total: Number,
    revoked: Number
});

export default mongoose.model("Snapshot", snapshotSchema);