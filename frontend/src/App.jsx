import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./app/hooks.js";
import { loadMe } from "./features/auth/authSlice.js";
import AppRouter from "./routes/AppRouter.jsx";

export default function App() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    if (token) dispatch(loadMe());
  }, [dispatch, token]);

  return <AppRouter />;
}
