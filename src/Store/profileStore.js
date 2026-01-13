import { create } from "zustand";

const profileStore = create((set) => ({
  profile: JSON.parse(localStorage.getItem("profile")) || {
    name: "Saleem Khan",
    role: "Freelancer",
    email: "saleem@email.com",
    avatar: null,
  },

  updateProfile: (data) => {
    localStorage.setItem("profile", JSON.stringify(data));
    set({ profile: data });
  },
}));

export default profileStore;
