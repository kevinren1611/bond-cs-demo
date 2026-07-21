"use client";

import { useState } from "react";
import { useBond } from "@/components/store";
import { PRESETS } from "@/lib/data";
import type { Preset } from "@/lib/types";

// Bug / feature / setup / trust quick-fill presets + free-text form. Submitting
// pushes a ticket into shared state (Triaging), which the Ops view picks up
// live. Timestamp is generated here in the handler (post-mount, hydration-safe)
// and passed into the reducer so the reducer stays pure.
export function SubmitRequest() {
  const { dispatch } = useBond();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [activePreset, setActivePreset] = useState<Preset | null>(null);
  const [showError, setShowError] = useState(false);

  const applyPreset = (preset: Preset) => {
    setActivePreset(preset);
    setTitle(preset.title);
    setDesc(preset.desc);
    setShowError(false);
  };

  const reset = () => {
    setTitle("");
    setDesc("");
    setActivePreset(null);
    setShowError(false);
  };

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setShowError(true);
      return;
    }
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    dispatch({
      type: "SUBMIT_TICKET",
      payload: {
        title: trimmedTitle,
        desc: desc.trim(),
        ticketType: activePreset ? activePreset.type : "general",
        badge: activePreset ? activePreset.badge : "p2",
        time,
      },
    });
    reset();
  };

  return (
    <div className="card-light">
      <div className="section-title">Submit a request</div>
      <div className="section-sub">
        Bug, feature idea, setup help, or a question about how Bond made a call.
      </div>

      <div className="preset-row">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className={
              activePreset?.label === preset.label
                ? "preset active-preset"
                : "preset"
            }
            onClick={() => applyPreset(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="form-grid">
        <div>
          <span className="field-label">Title</span>
          <input
            className={showError ? "text-field invalid" : "text-field"}
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (showError) setShowError(false);
            }}
            placeholder="e.g. Wrong urgency flag on a client email"
            aria-invalid={showError}
          />
          {showError && (
            <div className="field-error">
              Add a short title so the team knows what to look at.
            </div>
          )}
        </div>
        <div>
          <span className="field-label">Details</span>
          <textarea
            className="text-field"
            rows={3}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="What happened, and what did you expect instead?"
          />
        </div>
        <div>
          <button
            type="button"
            className="submit-btn"
            onClick={handleSubmit}
          >
            Submit request →
          </button>
        </div>
      </div>
    </div>
  );
}
