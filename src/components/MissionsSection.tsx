import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Clock, CheckCircle, Target, Filter } from "lucide-react";
import { MISSIONS } from "../data/missions";
import { MISSIONS_REVIEWED } from "../data/catalogStats";

const ACCENT = "#00d4ff";

const STATUS_COLORS = {
  completed: {
    bg: "rgba(0, 212, 255, 0.1)",
    border: "rgba(0, 212, 255, 0.25)",
    text: "#00d4ff",
    icon: CheckCircle,
  },
  active: {
    bg: "rgba(0, 255, 100, 0.1)",
    border: "rgba(0, 255, 100, 0.25)",
    text: "#00ff64",
    icon: Rocket,
  },
  future: {
    bg: "rgba(255, 180, 0, 0.1)",
    border: "rgba(255, 180, 0, 0.25)",
    text: "#ffb400",
    icon: Clock,
  },
};

const AGENCY_COLORS: Record<string, string> = {
  NASA: "#4a90d9",
  "NASA/ESA/ASI": "#7b68ee",
  "NASA/ESA/CSA": "#6a5acd",
  ESA: "#ff6b4a",
  "ESA/JAXA": "#8b7bff",
  CNSA: "#ff4d6d",
  JAXA: "#ff8855",
  ISRO: "#ffaa44",
};

const AGENCY_INITIALS: Record<string, string> = {
  NASA: "NA",
  "NASA/ESA/ASI": "NEA",
  "NASA/ESA/CSA": "NEC",
  ESA: "EA",
  "ESA/JAXA": "EJ",
  CNSA: "CN",
  JAXA: "JA",
  ISRO: "IS",
};

const STATUS_LABELS: Record<string, string> = {
  active: "Active",
  completed: "Completed",
  future: "Upcoming",
};

type FilterType = "all" | "completed" | "active" | "future";

function formatDate(dateStr: string): string {
  if (/^\d{4}$/.test(dateStr)) return dateStr;
  if (/^\d{4}-\d{2}$/.test(dateStr)) {
    return new Date(`${dateStr}-01T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  }
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function AgencyBadge({ agency }: { agency: string }) {
  const initials = AGENCY_INITIALS[agency] || agency.slice(0, 2).toUpperCase();
  const color = AGENCY_COLORS[agency] || "#888888";

  return (
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-[8px] font-bold tracking-wider"
      style={{
        background: `${color}15`,
        border: `1px solid ${color}30`,
        color: color,
        fontFamily: '"JetBrains Mono", monospace',
      }}
    >
      {initials}
    </div>
  );
}

export function MissionsSection() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered =
    filter === "all" ? MISSIONS : MISSIONS.filter((m) => m.status === filter);
  const active = filtered.filter((m) => m.status === "active");
  const completed = filtered.filter((m) => m.status === "completed");
  const future = filtered.filter((m) => m.status === "future");

  const activeCount = MISSIONS.filter((m) => m.status === "active").length;
  const completedCount = MISSIONS.filter(
    (m) => m.status === "completed",
  ).length;
  const futureCount = MISSIONS.filter((m) => m.status === "future").length;

  const renderMission = (
    mission: (typeof MISSIONS)[0],
    idx: number,
    side: "left" | "right",
  ) => {
    const status = STATUS_COLORS[mission.status];
    const StatusIcon = status.icon;
    return (
      <motion.div
        key={mission.id}
        initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: idx * 0.05 }}
        className="rounded-xl p-5 transition-all hover:scale-[1.01] group"
        style={{
          background: "rgba(13, 27, 42, 0.5)",
          border: "1px solid rgba(0, 212, 255, 0.08)",
        }}
      >
        <div className="flex items-start gap-3 mb-3">
          <AgencyBadge agency={mission.agency} />
          <div className="flex-1 min-w-0">
            <h3
              className="text-base font-semibold"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#e0e8f0",
              }}
            >
              {mission.name}
            </h3>
            <p className="mt-0.5 text-[11px] text-[#7e91a6]">
              {mission.agency}
            </p>
          </div>
          <span
            className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full flex-shrink-0"
            style={{
              background: status.bg,
              border: `1px solid ${status.border}`,
              color: status.text,
            }}
          >
            <StatusIcon size={10} />
            {STATUS_LABELS[mission.status]}
          </span>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#8ea1b5]">
          <span className="flex items-center gap-1">
            <Target size={10} /> {mission.target}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={10} /> {formatDate(mission.launchDate)}
          </span>
        </div>

        <p className="mb-3 text-xs leading-relaxed text-[#b6c4d2]">
          {mission.objective}
        </p>

        <div className="space-y-1">
          {mission.discoveries.slice(0, 2).map((d, i) => (
            <div
              key={i}
              className="flex items-start gap-2 text-[11px] leading-relaxed text-[#8ea1b5]"
            >
              <span style={{ color: ACCENT }}>›</span>
              {d}
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  const renderTimelineSection = (
    title: string,
    missions: typeof MISSIONS,
    color: string,
    icon: typeof Rocket,
  ) => {
    if (missions.length === 0) return null;
    const Icon = icon;
    return (
      <div className="mb-10">
        <h3
          className="mb-6 flex items-center gap-2 text-[12px] font-medium tracking-wide"
          style={{ fontFamily: '"Space Grotesk", sans-serif', color }}
        >
          {color === "#00ff64" && (
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          )}
          <Icon size={12} />
          {title}
        </h3>
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{
              background: `linear-gradient(180deg, ${color}22, rgba(0, 212, 255, 0.05))`,
            }}
          />

          <div className="space-y-4">
            {missions.map((mission, i) => (
              <div key={mission.id} className="relative">
                {/* Desktop timeline layout */}
                <div className="hidden md:grid md:grid-cols-[1fr_24px_1fr] gap-4 items-start">
                  {i % 2 === 0 ? (
                    <>
                      {renderMission(mission, i, "left")}
                      <div className="flex justify-center pt-4">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            background: color,
                            boxShadow: `0 0 8px ${color}44`,
                          }}
                        />
                      </div>
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <div className="flex justify-center pt-4">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            background: color,
                            boxShadow: `0 0 8px ${color}44`,
                          }}
                        />
                      </div>
                      {renderMission(mission, i, "right")}
                    </>
                  )}
                </div>
                {/* Mobile layout */}
                <div className="md:hidden">
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          background: color,
                          boxShadow: `0 0 6px ${color}44`,
                        }}
                      />
                      {i < missions.length - 1 && (
                        <div
                          className="w-px flex-1 min-h-[10px]"
                          style={{ background: `${color}22` }}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-2">
                      {renderMission(mission, i, "left")}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2
              className="mb-2 text-3xl font-semibold tracking-tight md:text-4xl"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#e8f0f8",
              }}
            >
              Mission <span style={{ color: ACCENT }}>control</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#8ea1b5]">
              {MISSIONS.length} missions tracked: {activeCount} active,{" "}
              {completedCount} completed, {futureCount} upcoming. Reviewed{" "}
              {MISSIONS_REVIEWED}.
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 mb-8">
          <Filter size={12} color="#556677" />
          {(["all", "completed", "active", "future"] as FilterType[]).map(
            (f) => {
              const isActive = filter === f;
              const colors: Record<string, string> = {
                all: "#8899aa",
                completed: "#00d4ff",
                active: "#00ff64",
                future: "#ffb400",
              };
              const labels: Record<FilterType, string> = {
                all: "All",
                completed: "Completed",
                active: "Active",
                future: "Upcoming",
              };
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={isActive}
                  className="rounded-lg px-3 py-1.5 text-[11px] transition-all"
                  style={{
                    background: isActive
                      ? `${colors[f]}12`
                      : "rgba(255,255,255,0.02)",
                    border: `1px solid ${isActive ? `${colors[f]}30` : "rgba(255,255,255,0.06)"}`,
                    color: isActive ? colors[f] : "#7e91a6",
                    fontFamily: '"Space Grotesk", sans-serif',
                  }}
                >
                  {labels[f]}
                </button>
              );
            },
          )}
        </div>

        {/* Timeline sections */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {filter === "all" || filter === "active"
              ? renderTimelineSection(
                  "Active missions",
                  active,
                  "#00ff64",
                  Rocket,
                )
              : null}
            {filter === "all" || filter === "completed"
              ? renderTimelineSection(
                  "Completed missions",
                  completed,
                  "#00d4ff",
                  CheckCircle,
                )
              : null}
            {filter === "all" || filter === "future"
              ? renderTimelineSection(
                  "Upcoming missions",
                  future,
                  "#ffb400",
                  Clock,
                )
              : null}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
