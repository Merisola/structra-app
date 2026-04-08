import express from "express";
import {
  generateDiscoveryPrompt,
  generateRefinementPrompt,
  generateExpansionPrompt, // Assuming you add this to prompts.js
} from "../prompts.js";
import { callAIService } from "../services/aiService.js";

const router = express.Router();

// --- ROUTE 1: Initial Generation ---
// --- ROUTE 1: Initial Generation ---
router.post("/interview", async (req, res) => {
  const { idea, questionCount, level, manualCount, milestoneCount } = req.body;

  try {
    // 0.1% Growth: Ensure we capture 0 correctly
    const finalTaskCount = manualCount !== undefined ? manualCount : (questionCount ?? 0);
    
    // Pass a flag to your prompt generator so it knows to skip the interview
    const prompt = generateDiscoveryPrompt(
      idea,
      level,
      finalTaskCount,
      milestoneCount,
      finalTaskCount === 0 // New argument: isSkipInterview
    );

    const data = await callAIService(prompt);
    res.json(data);
  } catch (error) {
    console.error("Interview Route Error:", error);
    res.status(500).json({ error: "Architect failed to deconstruct." });
  }
});

// --- ROUTE 2: Refinement ---
router.post("/refine", async (req, res) => {
  const { idea, answers, milestoneCount } = req.body;

  try {
    const prompt = generateRefinementPrompt(idea, answers, milestoneCount);
    const data = await callAIService(prompt);
    res.json(data);
  } catch (error) {
    console.error("Refine Route Error:", error);
    res.status(500).json({ error: "Architect failed to refine the roadmap." });
  }
});

// --- ROUTE 3: Expansion (FIXED 404) ---
// Note: Changed 'app' to 'router' and ensured path consistency
// server/routes/projectRoutes.js

router.post("/expand", async (req, res) => {
  const { title, idea } = req.body;

  try {
    // USE the helper function instead of the hardcoded string!
    const prompt = generateExpansionPrompt(idea, title);

    const data = await callAIService(prompt);
    
    // Log this to your terminal to see what the AI is actually sending back
    console.log("AI Expansion Response:", data); 

    res.json(data);
  } catch (error) {
    console.error("Expansion Route Error:", error);
    res.status(500).json({ error: "Architect failed to expand." });
  }
});

export default router;
