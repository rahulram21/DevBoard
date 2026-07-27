
import mongoose from "mongoose";
import { sessionModel } from "../../models/sessions.js";
import { checkAuthUserId } from "../../utils/commonUtil.js";
import dayjs from "dayjs";

export async function hoursPerWeekInsight(req, res){
    try {
        const userId = checkAuthUserId(req);
        if(!userId) {
            return res.status(400).json({ error: "No user found" });
        }
        const eightWeeksAgo = dayjs().subtract(8, 'week').toDate();
        const allHours = await sessionModel.aggregate([
          {
            $match: {
              userId: new mongoose.Types.ObjectId(userId),
              createdAt: { $gte: eightWeeksAgo },
            }
          },
          {
            $group: {
                _id: {
                    year: { $isoWeekYear: "$createdAt" },
                    week: { $isoWeek: "$createdAt" }
                },
                totalMins: {$sum: "$durationMins"}
            }
          },
          {
            $project: {
                _id: 0,
                year: "$_id.year",
                week: "$_id.week",
                totalHours: {$round: [{$divide: ["$totalMins", 60]}, 2]}
            }
          },
          {
            $sort: {
                year: 1, 
                week: 1
            }
          }
        ]);
        res.status(200).json(allHours);
    } catch (error) {
        console.error("Err with HooursPerWeekInsight---", error);
        res.status(500).json({ error: error?.message })
    }
}

export async function topFiveTagsByTimeSpentInsight(req, res) {
    try {
        const userId = checkAuthUserId(req);
        if(!userId) {
            return res.status(400).json({ error: "No user found" });
        }
        const topFiveTagsByTimeSpent = await sessionModel.aggregate([
          {
            $match: { userId: new mongoose.Types.ObjectId(userId) },
          },
          {
            $unwind: "$tags",
          },
          {
            $group: {
              _id: "$tags",
              totalDurationMins: { $sum: "$durationMins" },
            },
          },
          {
            $project: {
              _id: 0,
              tag: "$_id",
              totalHours: {
                $round: [{ $divide: ["$totalDurationMins", 60] }, 2],
              },
            },
          },
          {
            $sort: { totalDurationMins: -1 },
          },
          {
            $limit: 5,
          },
        ]);
        res.status(200).json(topFiveTagsByTimeSpent);
    } catch (error) {
        console.error("Err with topFiveTagsByTimeSpentInsight---", error);
        res.status(500).json({ error: error?.message })
    }
}