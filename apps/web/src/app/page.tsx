"use client";

import { useState } from "react";
import { BlueprintRenderer } from "@blueprint-ai/renderer";
import type { BlueprintDocument } from "@blueprint-ai/schema";

type CloneMode = "screenshot" | "website";

export default function Home() {
  const [mode, setMode] = useState<CloneMode>("screenshot");
  const [url, setUrl] = useState("");
  const [blueprint, setBlueprint] =
    useState<BlueprintDocument | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyzeWebsite() {
    const trimmedUrl = url.trim();

    if (!trimmedUrl || loading) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "website",
          url: trimmedUrl,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : "Failed to analyze website.",
        );
      }

      setBlueprint(data.blueprint);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Failed to analyze website.",
      );
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setBlueprint(null);
    setUrl("");
    setError("");
  }

  if (blueprint) {
    return (
      <main className="min-h-screen bg-[#fafafa] text-[#111]">
        <header className="border-b border-black/10 bg-white">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-sm font-bold text-white">
                B
              </div>

              <span className="text-lg font-semibold">
                Blueprint AI
              </span>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-black/10 px-4 py-2 text-sm"
            >
              New Clone
            </button>
          </div>
        </header>

        <BlueprintRenderer document={blueprint} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafafa] text-[#111]">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-sm font-bold text-white">
              B
            </div>

            <span className="text-lg font-semibold">
              Blueprint AI
            </span>
          </div>

          <button
            type="button"
            className="rounded-lg border border-black/10 px-4 py-2 text-sm"
          >
            Projects
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-24 pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium">
            AI-powered software architecture
          </div>

          <h1 className="text-5xl font-semibold tracking-tight">
            Turn interfaces into software.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/55">
            Upload a screenshot or provide a website URL. Blueprint AI
            analyzes the interface and turns it into a structured
            application.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-4xl">
          <div className="mb-4 flex justify-center">
            <div className="inline-flex rounded-xl border border-black/10 bg-white p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("screenshot");
                  setError("");
                }}
                className={`rounded-lg px-5 py-2 text-sm font-medium ${
                  mode === "screenshot"
                    ? "bg-black text-white"
                    : "text-black/55"
                }`}
              >
                Screenshot
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("website");
                  setError("");
                }}
                className={`rounded-lg px-5 py-2 text-sm font-medium ${
                  mode === "website"
                    ? "bg-black text-white"
                    : "text-black/55"
                }`}
              >
                Website URL
              </button>
            </div>
          </div>

          {mode === "screenshot" ? (
            <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-black/15 bg-white px-6 text-center">
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
              />

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-xl text-white">
                ↑
              </div>

              <h2 className="text-lg font-semibold">
                Upload a screenshot
              </h2>

              <p className="mt-2 text-sm text-black/45">
                PNG, JPG or WebP up to 10 MB
              </p>

              <span className="mt-6 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white">
                Choose image
              </span>
            </label>
          ) : (
            <div className="rounded-2xl border border-black/10 bg-white p-8">
              <label
                htmlFor="website-url"
                className="text-sm font-medium"
              >
                Website URL
              </label>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id="website-url"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      void handleAnalyzeWebsite();
                    }
                  }}
                  placeholder="https://example.com"
                  type="url"
                  disabled={loading}
                  className="h-12 flex-1 rounded-lg border border-black/10 bg-[#fafafa] px-4 text-sm outline-none focus:border-black/30 disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => void handleAnalyzeWebsite()}
                  disabled={!url.trim() || loading}
                  className="h-12 rounded-lg bg-black px-6 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {loading ? "Analyzing..." : "Analyze website"}
                </button>
              </div>

              {error ? (
                <p className="mt-3 text-sm text-red-600">
                  {error}
                </p>
              ) : (
                <p className="mt-3 text-xs text-black/40">
                  Enter a website URL to generate a Blueprint
                  representation.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-lg font-semibold">Recent projects</h2>

          <p className="mt-1 text-sm text-black/45">
            Your generated interfaces will appear here.
          </p>

          <div className="mt-5 rounded-2xl border border-black/10 bg-white p-10 text-center">
            <p className="text-sm text-black/40">
              No projects yet.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
