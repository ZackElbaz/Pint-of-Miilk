// // src/components/Calendar.jsx
// import React, { useMemo, useState } from "react";
// import "./Calendar.css";

// function getMonthGrid(year, monthIndex) {
//   const firstOfMonth = new Date(year, monthIndex, 1);
//   const startDay = (firstOfMonth.getDay() + 6) % 7; // Mon=0..Sun=6
//   const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

//   const cells = [];
//   for (let i = 0; i < startDay; i++) cells.push(null);
//   for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, monthIndex, d));

//   const weeks = [];
//   for (let i = 0; i < cells.length; i += 7) {
//     const slice = cells.slice(i, i + 7);
//     while (slice.length < 7) slice.push(null);
//     weeks.push(slice);
//   }
//   return weeks;
// }

// function addMonths(date, diff) {
//   const d = new Date(date);
//   d.setMonth(d.getMonth() + diff);
//   return d;
// }

// /* ---- Drag-to-scroll (imperative, safe in loops) ---- */
// const _dragAttached = new WeakSet();
// function attachDragScroll(el) {
//   if (!el || _dragAttached.has(el)) return;
//   _dragAttached.add(el);

//   let active = false;
//   let startY = 0;
//   let startScroll = 0;

//   const onDown = (e) => {
//     active = true;
//     startY = (e.touches ? e.touches[0].clientY : e.clientY) ?? 0;
//     startScroll = el.scrollTop;
//     el.style.cursor = "grabbing";
//   };
//   const onMove = (e) => {
//     if (!active) return;
//     const y = (e.touches ? e.touches[0].clientY : e.clientY) ?? 0;
//     el.scrollTop = startScroll - (y - startY);
//   };
//   const onUp = () => {
//     active = false;
//     el.style.cursor = "";
//   };

//   el.addEventListener("mousedown", onDown);
//   window.addEventListener("mousemove", onMove);
//   window.addEventListener("mouseup", onUp);

//   el.addEventListener("touchstart", onDown, { passive: true });
//   window.addEventListener("touchmove", onMove, { passive: false });
//   window.addEventListener("touchend", onUp);

//   // Optional: cleanup if element ever gets removed (not strictly required for SPA)
// }

// /* ---------------------------------------------------- */

// export default function Calendar({ events }) {
//   const [viewDate, setViewDate] = useState(() => {
//     const t = new Date();
//     return new Date(t.getFullYear(), t.getMonth(), 1);
//   });

//   const viewYear = viewDate.getFullYear();
//   const viewMonth = viewDate.getMonth();
//   const monthName = viewDate.toLocaleString(undefined, { month: "long" });

//   const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

//   const eventMap = useMemo(() => {
//     const map = {};
//     events.forEach((e) => {
//       map[e.date] ??= [];
//       map[e.date].push(e);
//     });
//     return map;
//   }, [events]);

//   const weeks = useMemo(
//     () => getMonthGrid(viewYear, viewMonth),
//     [viewYear, viewMonth]
//   );

//   const todayStr = new Date().toISOString().slice(0, 10);

//   return (
//     <div className="cal-wrapper">
//       <div className="cal-header">
//         {/* Left: jump to current month */}
//         <button
//             className="cal-today-btn"
//             onClick={() => {
//             const t = new Date();
//             // Jump to the 1st of the current month
//             setViewDate(new Date(t.getFullYear(), t.getMonth(), 1));
//             }}
//         >
//             Whats on right now?
//         </button>

//         {/* Center: month title */}
//         <div className="cal-title">
//             {monthName} {viewYear}
//         </div>

//         {/* Right: arrows grouped, prev then next (next stays on the far right) */}
//         <div className="cal-nav-group">
//             <button
//             className="cal-nav-btn"
//             onClick={() => setViewDate((d) => addMonths(d, -1))}
//             aria-label="Previous month"
//             >
//             ‹
//             </button>
//             <button
//             className="cal-nav-btn"
//             onClick={() => setViewDate((d) => addMonths(d, +1))}
//             aria-label="Next month"
//             >
//             ›
//             </button>
//         </div>
//       </div>


//       <div className="cal-weekdays">
//         {weekdays.map((w) => <div key={w} className="cal-weekday">{w}</div>)}
//       </div>

//       <div className="cal-grid">
//         {weeks.map((week, wi) =>
//           week.map((dateObj, di) => {
//             const key = `w${wi}-d${di}`;
//             const dateStr =
//               dateObj &&
//               `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`;

//             const dayEvents = dateStr ? eventMap[dateStr] || [] : [];
//             const isToday = dateStr === todayStr;

//             return (
//               <div key={key} className={`cal-cell ${dateObj ? "" : "empty"}`}>
//                 <div className="cal-daybar">
//                   <div className={`cal-daynum ${isToday ? "today" : ""}`}>
//                     {dateObj ? dateObj.getDate() : ""}
//                   </div>
//                 </div>

//                 {/* Ref callback attaches drag-to-scroll listeners once */}
//                 <div className="cal-events" ref={attachDragScroll}>
//                   {dayEvents.map((ev) => (
//                     <button
//                       key={ev.id}
//                       className={`cal-event ${ev.tag === "pint" ? "pint" : "other"}`}
//                       onClick={() => window.open(ev.link, "_blank", "noopener,noreferrer")}
//                       title={ev.name}
//                     >
//                       <span className="cal-event-text">{ev.name}</span>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>
//     </div>
//   );
// }



// src/components/Calendar.jsx
import React, { useMemo, useState } from "react";
import "./Calendar.css";

function getMonthGrid(year, monthIndex) {
  const firstOfMonth = new Date(year, monthIndex, 1);
  const startDay = (firstOfMonth.getDay() + 6) % 7; // Mon=0..Sun=6
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, monthIndex, d));

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    const slice = cells.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }
  return weeks;
}

function addMonths(date, diff) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + diff);
  return d;
}

/* ---- Drag-to-scroll (imperative, safe in loops) ---- */
const _dragAttached = new WeakSet();
function attachDragScroll(el) {
  if (!el || _dragAttached.has(el)) return;
  _dragAttached.add(el);

  let active = false;
  let startY = 0;
  let startScroll = 0;

  const onDown = (e) => {
    active = true;
    startY = (e.touches ? e.touches[0].clientY : e.clientY) ?? 0;
    startScroll = el.scrollTop;
    el.style.cursor = "grabbing";
  };
  const onMove = (e) => {
    if (!active) return;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) ?? 0;
    el.scrollTop = startScroll - (y - startY);
  };
  const onUp = () => {
    active = false;
    el.style.cursor = "";
  };

  el.addEventListener("mousedown", onDown);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);

  el.addEventListener("touchstart", onDown, { passive: true });
  window.addEventListener("touchmove", onMove, { passive: false });
  window.addEventListener("touchend", onUp);
}
/* ---------------------------------------------------- */

export default function Calendar({ events }) {
  const [viewDate, setViewDate] = useState(() => {
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), 1);
  });

  const viewYear = viewDate.getFullYear();
  const viewMonth = viewDate.getMonth();
  const monthName = viewDate.toLocaleString(undefined, { month: "long" });

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const eventMap = useMemo(() => {
    const map = {};
    events.forEach((e) => {
      map[e.date] ??= [];
      map[e.date].push(e);
    });
    return map;
  }, [events]);

  const weeks = useMemo(
    () => getMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const todayStr = new Date().toISOString().slice(0, 10);

  return (
    <div className="cal-wrapper">
      <div className="cal-header">
        {/* Left: jump to current month */}
        <button
          className="cal-today-btn"
          onClick={() => {
            const t = new Date();
            setViewDate(new Date(t.getFullYear(), t.getMonth(), 1));
          }}
        >
          Whats on right now?
        </button>

        {/* Center: month title */}
        <div className="cal-title">
          {monthName} {viewYear}
        </div>

        {/* Right: arrows grouped, prev then next (next stays on far right) */}
        <div className="cal-nav-group">
          <button
            className="cal-nav-btn"
            onClick={() => setViewDate((d) => addMonths(d, -1))}
            aria-label="Previous month"
          >
            ‹
          </button>
          <button
            className="cal-nav-btn"
            onClick={() => setViewDate((d) => addMonths(d, +1))}
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      <div className="cal-weekdays">
        {weekdays.map((w) => (
          <div key={w} className="cal-weekday">
            {w}
          </div>
        ))}
      </div>

      <div className="cal-grid">
        {weeks.map((week, wi) =>
          week.map((dateObj, di) => {
            const key = `w${wi}-d${di}`;
            const dateStr =
              dateObj &&
              `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`;

            const dayEvents = dateStr ? eventMap[dateStr] || [] : [];
            const isToday = dateStr === todayStr;

            return (
              <div
                key={key}
                className={`cal-cell ${dateObj ? "" : "empty"} ${isToday ? "today" : ""}`}
              >
                <div className="cal-daybar">
                  <div className="cal-daynum">
                    {dateObj ? dateObj.getDate() : ""}
                  </div>
                </div>

                {/* Ref callback attaches drag-to-scroll listeners once */}
                <div className="cal-events" ref={attachDragScroll}>
                  {dayEvents.map((ev) => (
                    <button
                      key={ev.id}
                      className={`cal-event ${ev.tag === "pint" ? "pint" : "other"}`}
                      onClick={() =>
                        window.open(ev.link, "_blank", "noopener,noreferrer")
                      }
                      title={ev.name}
                    >
                      <span className="cal-event-text">{ev.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
