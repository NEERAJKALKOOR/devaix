import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Mail, Loader2, Send } from "lucide-react";

interface EarlyAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EarlyAccessModal({ isOpen, onClose }: EarlyAccessModalProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setErrorMsg("Please enter an email address.");
      setStatus("error");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMsg(result.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setSuccessMsg(
        result.alreadySubscribed
          ? "This email is already on the early-access list. We will keep you posted."
          : "Your email has been saved to the early-access list."
      );
      setStatus("success");
      setEmail("");
    } catch {
      setErrorMsg("We could not reach the signup service. Please try again.");
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl z-10"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center text-center py-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-800 mb-4 animate-bounce">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  You are on the list
                </h3>
                <p className="mt-2 text-sm text-slate-500 max-w-sm">{successMsg}</p>
                <button
                  onClick={onClose}
                  className="mt-6 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition shadow-sm"
                >
                  Return to Exploration
                </button>
              </motion.div>
            ) : (
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-1 mt-2">
                  Secure Your Access
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Join developers and teams using Devaix to build long-term codebase memory. No spam, just product updates.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="email-address" className="sr-only">
                      Email address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        id="email-address"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status === "error") {
                            setStatus("idle");
                            setErrorMsg("");
                          }
                        }}
                        placeholder="you@domain.com"
                        className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-gray-400 focus:border-zinc-600 focus:ring-2 focus:ring-zinc-200 outline-none transition"
                      />
                    </div>
                    {status === "error" && (
                      <motion.p
                        initial={{ opacity: 0, y: -2 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-xs text-red-600"
                      >
                        {errorMsg}
                      </motion.p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition disabled:bg-slate-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg hover:-translate-y-0.5 transform"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving your spot...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Join Early Access
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
