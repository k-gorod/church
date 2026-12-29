"use client";

import App from "components/App";
import { AppStateProvider } from "context/AppState";

export default function Home() {
  return (
    <AppStateProvider>
      <App />
    </AppStateProvider>
  );
}