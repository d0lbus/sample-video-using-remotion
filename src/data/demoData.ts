export const demoUser = {
  name: "Alex",
  email: "alex@example.com",
  currency: "PHP"
};

export const demoProject = {
  title: "Launch Portfolio Website",
  type: "Project",
  category: "Career",
  progress: 60,
  completedSubtasks: 3,
  totalSubtasks: 5,
  nextStep: "Write the About section",
  lastAction: "Finished homepage layout",
  pauseNote: "Continue from the homepage layout. Keep the copy short."
};

export const demoRoutine = {
  title: "Morning Workout",
  type: "Routine",
  schedule: "Mon, Wed, Fri",
  streak: 4,
  weeklyProgress: 66
};

export const demoBudget = {
  goal: "Camera Setup Fund",
  planned: 5000,
  spent: 1800,
  pending: 700,
  remaining: 2500,
  usedPercent: 36
};

export const demoStats = {
  completedToday: 7,
  activeProjects: 3,
  activeRoutines: 2,
  growth: 60,
  streak: 4,
  weeklyCompleted: 24,
  strongestCategory: "Career"
};

export const miniCards = [
  {
    title: "Launch Portfolio",
    subtitle: "Career project",
    accent: "green"
  },
  {
    title: "Morning Workout",
    subtitle: "Routine · Mon/Wed/Fri",
    accent: "yellow"
  },
  {
    title: "Save ₱5,000",
    subtitle: "Camera setup fund",
    accent: "blue"
  },
  {
    title: "Study Plan",
    subtitle: "Finals preparation",
    accent: "red"
  }
] as const;
