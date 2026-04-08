// Add milestoneCount to the parameters here!
export const generateDiscoveryPrompt = (
  idea,
  level,
  questionCount,
  milestoneCount,
) => {
  // 0.1% Growth: Coerce to Number to ensure the check doesn't fail on string "0"
  const count = Number(questionCount);

  // CRITICAL: Strict check for 0.
  if (count === 0) {
    return `You are the Structra Architect. 
    Project/Topic: "${idea}". 
    Target Depth: Level ${level}/5.
    
    STRICT CONSTRAINT: The user has skipped the interview. Do NOT provide questions.
    Generate EXACTLY ${milestoneCount || 1} high-level milestone(s). 
    
    TASK: Generate a strategic execution roadmap immediately.
    OUTPUT: Return ONLY a JSON object with a "milestones" key.
    Each milestone must include: "title", "estimated_complexity_score", and "subtasks" (array of strings).
    Example: {"milestones": [{"title": "Phase 1", "estimated_complexity_score": 3, "subtasks": ["Initial Setup"]}]}`;
  }

  // Fallback: Standard discovery mode
  return `You are the Structra Discovery Agent. 
  Project/Topic: "${idea}". 
  Target Depth: Level ${level}/5.
  TASK: Generate exactly ${count} clarifying questions.
  OUTPUT: Return ONLY a JSON object with a "questions" key.
  Example: {"questions": ["Q1", "Q2"]}`;
};

export const generateRefinementPrompt = (idea, answers, milestoneCount = 3) => {
  const answersString = Object.entries(answers)
    .map(([qId, text]) => `Detail: ${text}`)
    .join("\n");

  return `You are the Structra Architect. 
  Original Idea: "${idea}"
  Additional Context from User:
  ${answersString}

  TASK: Generate a final, high-level strategic roadmap based on the original idea and the new details provided.
  
  CONSTRAINT: You must generate EXACTLY ${milestoneCount} milestones. 
  Each milestone must be distinct and follow the chronological order of project execution.

  OUTPUT: Return ONLY a JSON object with a "milestones" key. 
  Each milestone needs a "title", "estimated_complexity_score" (1-10), and "subtasks" (array of strings).`;
};

/**
 * UPDATED: Added explicit instructions for subtask format to match frontend
 * and fixed context variables.
 */
export const generateExpansionPrompt = (idea, milestoneTitle) => {
  return `
    You are an expert Project Architect. 
    Context: We are working on the project "${idea || "General Project"}".
    Focus: Provide a deep-dive breakdown for the milestone: "${milestoneTitle}".

    TASK: Deconstruct this specific milestone into 3 to 5 actionable sub-steps.
    
    STRICT OUTPUT FORMAT: 
    Return ONLY a JSON object. The "subtasks" key must be an array of STRINGS, not objects.
    
    Example:
    {
      "subtasks": [
        "First specific action item",
        "Second specific action item",
        "Third specific action item"
      ]
    }
  `;
};
