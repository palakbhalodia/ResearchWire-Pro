// Save project
export const saveProject = (query) => {
  const existing = JSON.parse(localStorage.getItem("projects")) || [];
  const newProject = {
    id: Date.now(),
    query,
    createdAt: new Date().toLocaleString(),
  };

  localStorage.setItem("projects", JSON.stringify([newProject, ...existing]));
};

// Get projects
export const getProjects = () => {
  return JSON.parse(localStorage.getItem("projects")) || [];
};

// Save history
export const saveHistory = (query) => {
  const existing = JSON.parse(localStorage.getItem("history")) || [];
  const newEntry = {
    id: Date.now(),
    query,
    searchedAt: new Date().toLocaleString(),
  };

  localStorage.setItem("history", JSON.stringify([newEntry, ...existing]));
};

// Get history
export const getHistory = () => {
  return JSON.parse(localStorage.getItem("history")) || [];
};
