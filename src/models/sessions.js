import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    date: {type: Date, required: true},
    durationMins: {type: Number, required: true}, 
    tags: {type: [String], required: true}, 
    mood: {type: Number, required: true, min: [1, "Atleast 1"], max: [5, "Maximum 5"]},
    notes: {type: String},
    deleted: {type: Boolean, default: false}
}, { timestamps: true })

sessionSchema.index({ userId: 1, date: -1 });
sessionSchema.index({ notes: "text" });

const sessionModel = mongoose.model('Session', sessionSchema);

export { sessionModel }