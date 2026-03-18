import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "@/services/api";
import type { User } from "@/types";

export const useAuthStore = defineStore("auth", () => {
    const user = ref<User | null>(null);
    const token = ref<string | null>(localStorage.getItem("token"));

    const isLoggedIn = computed(() => !!token.value);
    const isAdmin = computed(() => user.value?.role === "admin");

    async function login(email: string, password: string) {
        const { data } = await api.post("/login", { email, password });
        token.value = data.token;
        user.value = data.user;
        localStorage.setItem("token", data.token);
    }

    async function logout() {
        await api.post("/logout");

        token.value = null;
        user.value = null;
        localStorage.removeItem("token");
    }

    async function fetchMe() {
        try {
            const { data } = await api.get("/me");
            user.value = data;
        } catch {
            token.value = null;
            localStorage.removeItem("token");
        }
    }

    async function register(payload: {
    name: string
    email: string
    password: string
    password_confirmation: string
    phone?: string
}) {
    const { data } = await api.post('/register', payload)
    token.value = data.token
    user.value  = data.user
    localStorage.setItem('token', data.token)
}


    return { user,register, token, isLoggedIn, isAdmin, login, logout, fetchMe };
});
