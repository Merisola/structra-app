// src/utils/validation.ts

export const validateProjectLogic = (
  idea: string,
  level: number,
  questionCount: number,
  milestoneCount: number, // Add this parameter
) => {
  // Example of using the new parameter for 0.1% smarter validation
  if (questionCount === 0 && (milestoneCount < 1 || milestoneCount > 10)) {
    return {
      valid: false,
      message:
        "For instant roadmaps, please select between 1 and 10 milestones.",
    };
  }

  // Your existing validation logic...
  if (idea.length < 3) {
    return {
      valid: false,
      message: "Your vision is a bit too short to architect!",
    };
  }

  return { valid: true, message: "" };
};
