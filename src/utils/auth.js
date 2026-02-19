// Save user
export const registerUser = (user) => {
  localStorage.setItem("auth_user", JSON.stringify(user));
};

// Get user
export const getUser = () => {
  const user = localStorage.getItem("auth_user");
  return user ? JSON.parse(user) : null;
};

// Login check
export const loginUser = (email, password) => {
  const user = getUser();
  if (user && user.email === email && user.password === password) {
    localStorage.setItem("is_logged_in", "true");
    return true;
  }
  return false;
};

// Check login
export const isAuthenticated = () => {
  return localStorage.getItem("is_logged_in") === "true";
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("is_logged_in");
};
