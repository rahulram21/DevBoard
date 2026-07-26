import { sessionModel } from "../../models/sessions.js";
import { checkAuthUserId } from "../../utils/commonUtil.js";
import dayjs from "dayjs";
import customParseFormat from 'dayjs/plugin/customParseFormat.js';

dayjs.extend(customParseFormat);

export async function createSession(req, res) {
  try {
    const { durationMins, tags, mood, notes } = req.body;
    if (!durationMins || !tags || !mood || !notes) {
      return res
        .status(400)
        .json({ error: "One or more required parameters are missing" });
    }
    const userId = checkAuthUserId(req);
    if (!userId) {
      return res.status(400).json({ error: "User not found" });
    }
    const currentDate = Date.now();
    const newSession = await sessionModel.create({
      userId: userId,
      date: currentDate,
      durationMins: durationMins,
      tags: tags,
      mood: mood,
      notes: notes || "",
    });
    res.status(200).json(newSession);
  } catch (error) {
    console.error("ERR with createSession---", error);
    res.status(500).json({ error: error.message });
  }
}

export async function getSessions(req, res) {
  try {
    const { from_date, to_date } = req.body;
    if (!from_date || !to_date) {
      return res
        .status(400)
        .json({ error: "From_date and To_date is required" });
    }
    const userId = checkAuthUserId(req);
    if (!userId) {
      return res.status(400).json({ error: "User not found" });
    }
    const fromDate = dayjs(from_date, "DD-MM-YYYY").toDate();
    const toDate = dayjs(to_date, "DD-MM-YYYY").toDate();
    const fetchedSessions = await sessionModel.find({
      userId,
      createdAt: { $gte: fromDate, $lte: toDate },
    });
    if (fetchedSessions?.length === 0) {
      return res.status(200).json({ message: "No records found" });
    }
    res.status(200).json(fetchedSessions);
  } catch (error) {
    console.error("Err with getSessions", error);
    res.status(500).json({ error: error.message });
  }
}

export async function updateSession(req, res) {
    try {
        const { sessionId } = req.params;
        const updates = req.body;
        if(!sessionId) {
            return res.status(400).json({ error: 'Session ID is mandatory' });
        }
        const updatedSession = await sessionModel.findByIdAndUpdate(sessionId, updates, {new: true, runValidators: true});
        res.status(200).json(updatedSession);        
    } catch(error) {
        console.error("Err with updateSession", error);
        res.status(500).json({ error: error.message });
    }
}

export async function deleteSession(req, res) {
    try {
        const { sessionId } = req.params;
        if (!sessionId) {
            return res.status(400).json({ error: "Session ID is mandatory" });
        }
        const softDeleteSession = await sessionModel.findByIdAndUpdate(sessionId, {deleted: true}, {new: true});
        if(softDeleteSession){
            res.status(200).json({ message: `Deleted session: ${softDeleteSession?._id} successfully`});
        }
                
    } catch (error) {
        console.error("Err with deleteSession", error);
        res.status(500).json({ error: error.message });
    }
}
