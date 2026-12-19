"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDeveloper } from "./components/conntext";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const{developers} = useDeveloper();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      username.trim().toLowerCase() === "saleemishfaq" &&
      password === "12345"
    ) {
      setError("");
      router.push("/admin");
    } else {
      developers.filter((developer) => {
        if (
          developer.email.toLowerCase() === username.trim().toLowerCase() &&
          developer.password === password
        ) {
          setError("");
          router.push("/user");
          sessionStorage.setItem("developer", JSON.stringify(developer));
          console.log(developer);
        } else {
          setError("Invalid username or password.");
        }
      });
    }
  };

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#050816] via-[#0a1030] to-[#150a2e] px-4 py-10 font-sans antialiased">

      {/* Background: grid + glow orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] animate-pulse rounded-full bg-indigo-600/35 blur-[130px]" />
        <div className="absolute -bottom-48 -right-40 h-[560px] w-[560px] animate-pulse rounded-full bg-fuchsia-600/25 blur-[140px] [animation-delay:1.5s]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[100px]" />
      </div>

      {/* Card with gradient border */}
      <div className="w-full max-w-md rounded-[28px] bg-gradient-to-b from-white/25 via-white/5 to-indigo-400/30 p-px shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        <div className="rounded-[27px] bg-slate-950/80 p-8 backdrop-blur-2xl sm:p-10">

          {/* Header */}
          <div className="mb-9 text-center">
            <div className="relative mx-auto mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-3xl font-extrabold text-white shadow-[0_12px_40px_rgba(139,92,246,0.6)]">
              <span className="absolute inset-0 animate-ping rounded-2xl bg-indigo-500/20 [animation-duration:3s]" />
              <span className="relative">T</span>
            </div>

            <h1 className="bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
              TaskFlow
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Welcome back 👋 Sign in to your admin account
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Username */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Username
              </label>

              <div className="group relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition group-focus-within:text-indigo-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0"
                    />
                  </svg>
                </span>

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.05] py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 hover:bg-white/[0.08] focus:border-indigo-400/70 focus:bg-white/[0.09] focus:ring-4 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Password
              </label>

              <div className="group relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition group-focus-within:text-indigo-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 10.5V7.5a4.5 4.5 0 00-9 0v3m-1.5 0h12a1.5 1.5 0 011.5 1.5v7.5a1.5 1.5 0 01-1.5 1.5H6a1.5 1.5 0 01-1.5-1.5V12A1.5 1.5 0 016 10.5z"
                    />
                  </svg>
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.05] py-3.5 pl-12 pr-16 text-white outline-none transition placeholder:text-slate-500 hover:bg-white/[0.08] focus:border-indigo-400/70 focus:bg-white/[0.09] focus:ring-4 focus:ring-indigo-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                <span>⚠️</span>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 py-3.5 font-semibold text-white shadow-[0_12px_30px_rgba(139,92,246,0.45)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_18px_40px_rgba(139,92,246,0.65)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white/70 active:translate-y-0 active:scale-[0.98]"
            >
              Login to Admin Panel →
            </button>
          </form>

          {/* Divider */}
          <div className="my-7 flex items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Demo access
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
          </div>

          {/* Demo credentials */}
          <div className="rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/5 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                Demo Admin Account
              </span>

              <button
                type="button"
                onClick={() => {
                  setUsername("saleemishfaq");
                  setPassword("12345");
                  setError("");
                }}
                className="rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500 hover:text-white"
              >
                Auto-fill
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-black/25 px-3.5 py-2.5">
                <span className="text-slate-400">Username</span>
                <code className="font-mono font-semibold text-white">
                  saleemishfaq
                </code>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-black/25 px-3.5 py-2.5">
                <span className="text-slate-400">Password</span>
                <code className="font-mono font-semibold text-white">
                  12345
                </code>
              </div>
            </div>
          </div>

          <p className="mt-7 text-center text-xs text-slate-500">
            TaskFlow Admin Dashboard · Secure Login
          </p>
        </div>
      </div>
    </div>
  );
}
