import { create } from "zustand";

const authStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("authUser")) || null,

  isAuth: !!localStorage.getItem("authUser"),

  login: (user) => {
    localStorage.setItem("authUser", JSON.stringify(user));
    set({ user, isAuth: true });
  },

  logout: () => {
    localStorage.removeItem("authUser");
    set({ user: null, isAuth: false });
  },
}));

export default authStore;