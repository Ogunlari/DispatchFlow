import { useAppSelector } from "../../app/hooks.js";

export const useAuth = () => useAppSelector((state) => state.auth);
