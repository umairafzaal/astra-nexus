"use client";

import { useEffect, useRef, useState } from "react";
import { apiRequest } from "@/lib/api";
import styles from "./login.module.css";

const BOOT = [
  "> Establishing secure uplink...",
  "> Encrypting channel...",
  "> Orbital vault sealed.",
  "> Identity required.",
].join("\n");

export default function LoginPage() {
  const [typed, setTyped] = useState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTyped((n) => Math.min(n + 1, BOOT.length)), 28);
    return () => clearInterval(timer);
  }, []);

  // Falling code behind the vault
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let drops = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array.from({ length: Math.ceil(canvas.width / 16) }, () => Math.random() * -50);
    }
    resize();
    window.addEventListener("resize", resize);
    const timer = setInterval(() => {
      context.fillStyle = "rgba(2, 5, 7, 0.12)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#10b981";
      context.font = "14px monospace";
      drops.forEach((y, i) => {
        context.fillText("01ASTRNEXUS#$%<>"[Math.floor(Math.random() * 16)], i * 16, y * 16);
        drops[i] = y * 16 > canvas.height && Math.random() > 0.97 ? 0 : y + 1;
      });
    }, 60);
    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState("locked"); // locked | checking | open

  function unlock(event) {
    event.preventDefault();
    setState("checking");
    setError("");
    apiRequest("/api/login", "POST", { password })
      .then(() => {
        setState("open");
        setTimeout(() => window.location.assign("/dashboard"), 1800);
      })
      .catch((problem) => {
        setState("locked");
        setPassword("");
        setError(problem.message);
      });
  }

  return (
    <div className={styles.screen}>
      <canvas ref={canvasRef} className={styles.rain} aria-hidden="true" />
      <form className={`${styles.vault} ${state === "open" ? styles.open : ""} ${error ? styles.denied : ""}`} onSubmit={unlock}>
        <div className={styles.lock} aria-hidden="true">{state === "open" ? "🔓" : "🔒"}</div>
        <p className={styles.tag}>TOP SECRET · RESTRICTED AREA</p>
        <h1>Astra Nexus Vault</h1>
        <pre className={styles.boot}>{BOOT.slice(0, typed)}▌</pre>
        <input type="password" aria-label="Access code" placeholder="ENTER ACCESS CODE" autoComplete="current-password"
          autoFocus required value={password} onChange={(event) => setPassword(event.target.value)} />
        <button type="submit" disabled={state !== "locked"}>
          {state === "checking" ? "VERIFYING…" : state === "open" ? "ACCESS GRANTED" : "UNLOCK"}
        </button>
        <p className={styles.error} role="alert">{error && `ACCESS DENIED: ${error}`}</p>
      </form>
    </div>
  );
}
