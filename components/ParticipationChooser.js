"use client";

import { useState } from "react";

const DESTINATIONS = {
  patient: "/klinichni-prouchvaniya/patsienti#apply-form",
  volunteer: "/klinichni-prouchvaniya/zdravi-dobrovoltsi#apply-form",
};

export default function ParticipationChooser({ compact = false }) {
  const [role, setRole] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!DESTINATIONS[role]) {
      setError("Изберете Пациент или Здрав доброволец.");
      return;
    }
    window.location.assign(DESTINATIONS[role]);
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-3" : "space-y-4"}>
      <p
        className={
          compact
            ? "text-sm font-semibold leading-5 text-gray-900"
            : "text-base font-semibold leading-6 text-gray-900"
        }
      >
        Станете наш пациент или здрав доброволец
      </p>
      <div>
        <select
          id={compact ? "quick-participation-role" : "participation-role"}
          aria-label="Пациент или здрав доброволец"
          value={role}
          onChange={(event) => {
            setRole(event.target.value);
            setError("");
          }}
          className={`w-full rounded-lg border border-gray-300 bg-white focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#04737d] ${
            compact ? "px-3 py-2 text-sm" : "px-4 py-2.5"
          }`}
        >
          <option value="">Изберете</option>
          <option value="patient">Пациент</option>
          <option value="volunteer">Здрав доброволец</option>
        </select>
        {error ? (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        ) : null}
      </div>
      <button
        type="submit"
        className={`w-full rounded-full bg-[#04737d] font-semibold text-white transition-colors hover:bg-[#035057] ${
          compact ? "py-3 text-sm" : "py-3"
        }`}
      >
        Продължи
      </button>
    </form>
  );
}
