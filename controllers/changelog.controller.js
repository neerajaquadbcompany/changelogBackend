import Changelog from "../models/changelog.model.js";

export const createChangelog = async (req, res) => {
  try {
    const {
      date,
      tag,
      category,
      title,
      short_description,
      long_description,
      reason,
      final_date,
    } = req.body;

    if (!date || !tag || !category || !title || !short_description || !long_description) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const data = {
      date: new Date(date), 
      tag,
      category,
      title,
      short_description,
      long_description,
    };

    if (category === "Date Extension") {
      data.reason = reason;
      data.final_date = final_date ? new Date(final_date) : null; 
    }

    const newLog = await Changelog.create(data);

    return res.status(201).json({
      success: true,
      message: "Changelog created",
      data: newLog,
    });
  } catch (err) {
    console.error("Changelog create error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getChangelogs = async (req, res) => {
  try {
    const { category } = req.query;

    let filter = {};
    if (category) filter.category = category;

    const logs = await Changelog.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: logs,
    });
  } catch (error) {
    console.error("Get changelogs error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getChangelogById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Changelog ID is required",
      });
    }

    const changelog = await Changelog.findById(id);

    if (!changelog) {
      return res.status(404).json({
        success: false,
        message: "Changelog not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: changelog,
    });
  } catch (error) {
    console.error("Get single changelog error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
