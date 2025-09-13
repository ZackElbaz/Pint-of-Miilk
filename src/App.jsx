// src/App.jsx
import React, { useMemo, useState, useEffect, useRef } from "react";
import Calendar from "./components/Calendar.jsx";
import { events as allEvents } from "./data/events.js";
import "./App.css";

const FILTERS = {
  ALL: "all",
  PINT: "pint",
  OTHER: "other",
};

export default function App() {
  const [tagFilter, setTagFilter] = useState(FILTERS.ALL);

  // Unique locations (alphabetical). Requires each event to have `location`.
  const locations = useMemo(() => {
    const set = new Set(allEvents.map((e) => e.location).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  // Selected locations: empty Set = show all locations
  const [selectedLocations, setSelectedLocations] = useState(() => new Set());
  const hasLocationSelection = selectedLocations.size > 0;

  // Dropdown open/close
  const [locOpen, setLocOpen] = useState(false);
  const locRef = useRef(null);
  useEffect(() => {
    const onDocClick = (e) => {
      if (!locRef.current) return;
      if (!locRef.current.contains(e.target)) setLocOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("touchstart", onDocClick, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("touchstart", onDocClick);
    };
  }, []);

  const toggleLocation = (loc) => {
    setSelectedLocations((prev) => {
      const next = new Set(prev);
      if (next.has(loc)) next.delete(loc);
      else next.add(loc);
      return next;
    });
  };
  const clearLocations = () => setSelectedLocations(new Set());

  // Final filtered list
  const filtered = useMemo(() => {
    let base = allEvents;
    if (tagFilter === FILTERS.PINT) base = base.filter((e) => e.tag === "pint");
    else if (tagFilter === FILTERS.OTHER) base = base.filter((e) => e.tag === "other");

    if (!hasLocationSelection) return base;
    return base.filter((e) => selectedLocations.has(e.location));
  }, [tagFilter, hasLocationSelection, selectedLocations]);

  return (
    <div className="app-container">
      <header className="app-header">
        <img
          src={`${import.meta.env.BASE_URL}PintOfMiilkLogo.jpg`}
          alt="Pint of Miilk Logo"
          className="app-logo"
        />
      </header>

      <section className="filters">
        <button
          className={`filter-btn filter-all ${tagFilter === FILTERS.ALL ? "active" : ""}`}
          onClick={() => setTagFilter(FILTERS.ALL)}
        >
          All
        </button>

        <button
          className={`filter-btn filter-pint ${tagFilter === FILTERS.PINT ? "active" : ""}`}
          onClick={() => setTagFilter(FILTERS.PINT)}
        >
          Pint of Miilk
        </button>

        <button
          className={`filter-btn filter-other ${tagFilter === FILTERS.OTHER ? "active" : ""}`}
          onClick={() => setTagFilter(FILTERS.OTHER)}
        >
          Others
        </button>

        {/* Locations dropdown */}
        <div className="loc-filter" ref={locRef}>
          <button
            className={`filter-btn filter-loc ${hasLocationSelection ? "active" : ""}`}
            onClick={() => setLocOpen((o) => !o)}
            aria-haspopup="listbox"
            aria-expanded={locOpen}
          >
            Locations
            <span className="count-slot">
              {hasLocationSelection ? ` (${selectedLocations.size})` : ""}
            </span>
            <span className="caret" aria-hidden>▾</span>
          </button>


          {locOpen && (
            <div className="loc-dropdown" role="listbox">
              <div className="loc-dropdown-header">
                <span>Filter by location</span>
                {hasLocationSelection && (
                  <button className="loc-clear" onClick={clearLocations}>
                    Clear
                  </button>
                )}
              </div>

              <ul className="loc-list">
                {locations.map((loc) => {
                  const on = selectedLocations.has(loc);
                  return (
                    <li key={loc}>
                      <button
                        type="button"
                        className="loc-item"
                        onClick={() => toggleLocation(loc)}
                        aria-pressed={on}
                      >
                        <span className={`check ${on ? "on" : ""}`} aria-hidden>
                          {on ? "●" : "○"}
                        </span>
                        <span className="loc-label">{loc}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="loc-hint">
                {hasLocationSelection
                  ? "Showing only selected locations."
                  : "No location selected — showing all locations."}
              </div>
            </div>
          )}
        </div>
      </section>

      <main className="calendar-section">
        <Calendar events={filtered} />
      </main>
    </div>
  );
}


// npm run build
// npm run deploy

// npm run deploy
