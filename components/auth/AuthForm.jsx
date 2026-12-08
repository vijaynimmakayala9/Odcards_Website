"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/context/Store";
import { field, btn } from "@/lib/utils";
export default function AuthForm({ mode }) {
  const s = useStore(),
    r = useRouter(),
    [err, E] = useState(""),
    [show, V] = useState(false),
    [busy, B] = useState(false);
  const destination = () => {
    const n = new URLSearchParams(location.search).get("next");
    return n && n.startsWith("/") && !n.startsWith("//") && !n.includes("\\")
      ? n
      : "/account";
  };
  useEffect(() => {
    if (s.ready && s.user && (mode === "login" || mode === "register"))
      r.replace(destination());
  }, [s.ready, s.user, mode, r]);
  function submit(e) {
    e.preventDefault();
    E("");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    f.email = f.email.trim().toLowerCase();
    if (mode === "forgot-password") {
      s.toast("Demo only: no email sent.");
      r.push("/reset-password?email=" + encodeURIComponent(f.email));
      return;
    }
    if (mode === "reset-password") {
      if (f.password !== f.confirm) return E("Passwords do not match");
      if (!s.users.some((u) => u.email === f.email))
        return E("Unknown demo account");
      s.patch({
        users: s.users.map((u) =>
          u.email === f.email ? { ...u, password: f.password } : u,
        ),
      });
      s.toast("Demo password updated");
      r.push("/login");
      return;
    }
    let u = s.users.find((u) => u.email === f.email);
    if (mode === "register") {
      if (u) return E("Email already registered");
      if (f.password !== f.confirm) return E("Passwords do not match");
      u = {
        name: f.name,
        email: f.email,
        phone: f.phone,
        password: f.password,
      };
      s.patch((x) => ({ users: [...x.users, u] }));
    } else if (!u || u.password !== f.password)
      return E("Invalid email or password");
    B(true);
    s.patch({ user: { name: u.name, email: u.email, phone: u.phone } });
    r.replace(destination());
  }
  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-5 py-12 md:grid-cols-2">
      <img
        src="/images/wedcard.jpg"
        alt="Fine stationery"
        className="hidden h-full max-h-[650px] w-full rounded-2xl object-cover md:block"
      />
      <form
        onSubmit={submit}
        className="space-y-4 rounded-2xl bg-white p-6 sm:p-10"
      >
        <h1 className="font-serif text-4xl capitalize">
          {mode.replaceAll("-", " ")}
        </h1>
        <p className="text-sm text-slate-500">
          Frontend demonstration only. Do not use real passwords.
        </p>
        {mode === "login" && (
          <p className="rounded bg-[#F7F5F0] p-3 text-sm">
            demo@odcards.test / Demo1234
          </p>
        )}
        {mode === "register" && (
          <>
            <label className="block">
              Full name
              <input required name="name" className={field} />
            </label>
            <label className="block">
              Phone
              <input
                required
                name="phone"
                pattern="[0-9]{10}"
                className={field}
              />
            </label>
          </>
        )}
        <label className="block">
          Email
          <input required type="email" name="email" className={field} />
        </label>
        {mode !== "forgot-password" && (
          <>
            <label className="block">
              Password
              <input
                required
                minLength={6}
                type={show ? "text" : "password"}
                name="password"
                className={field}
              />
            </label>
            <button
              type="button"
              onClick={() => V(!show)}
              className="text-sm underline"
            >
              {show ? "Hide" : "Show"} password
            </button>
          </>
        )}
        {["register", "reset-password"].includes(mode) && (
          <label className="block">
            Confirm password
            <input required type="password" name="confirm" className={field} />
          </label>
        )}
        {mode === "register" && (
          <label className="block text-sm">
            <input required type="checkbox" /> I accept the{" "}
            <Link href="/policies" className="underline">
              demo terms
            </Link>
          </label>
        )}
        {err && (
          <p role="alert" className="text-red-700">
            {err}
          </p>
        )}
        <button disabled={busy} className={btn + " w-full"}>
          {busy ? "Please wait…" : "Continue"}
        </button>
        <div className="flex flex-wrap gap-4 text-sm underline">
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
          <Link href="/forgot-password">Forgot password?</Link>
        </div>
      </form>
    </div>
  );
}
