import mongoose from "mongoose";

const unitSchema = new mongoose.Schema({
    unitId: String,
    drugType: String,
    currentOwner: String,
    previousOwner: String,
    transferTime: Number,
    status: {
        type: String,
        enum: ['ACTIVE', 'REVOKED']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

export default mongoose.model('MedicineUnit', unitSchema);