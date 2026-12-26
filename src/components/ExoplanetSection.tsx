import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Filter,
  Download,
  ExternalLink,
  ArrowUpDown,
  Globe2,
  Search,
  X,
} from "lucide-react";
import {
  EXOPLANETS,
  EXOPLANET_METHODS,
  EXOPLANET_FACILITIES,
  EXOPLANET_YEARS,
  EXOPLANET_HOSTS,
  EXOPLANET_META,
  ExoplanetData,
} from "../data/exoplanets";
import { useStore } from "../store/useStore";

type SortKey = keyof ExoplanetData;
type SortDir = "asc" | "desc";

const PER_PAGE = 8;

const numberFormatter = new Intl.NumberFormat("en-US");

const CSV_COLUMNS: { key: keyof ExoplanetData; label: string }[] = [
  { key: "pl_name", label: "Name" },
  { key: "hostname", label: "Host" },
  { key: "disc_year", label: "Discovery Year" },
  { key: "disc_method", label: "Discovery Method" },
  { key: "disc_facility", label: "Discovery Facility" },
  { key: "pl_orbper", label: "Orbital Period (days)" },
  { key: "pl_bmasse", label: "Mass (Earth masses)" },
  { key: "pl_rade", label: "Radius (Earth radii)" },
  { key: "pl_eqt", label: "Equilibrium Temperature (K)" },
  { key: "sy_dist", label: "Distance (pc)" },
  { key: "sy_snum", label: "Stars in System" },
  { key: "pl_orbsmax", label: "Semi-major Axis (AU)" },
];

function csvCell(value: string | number | null): string {
  if (value === null || value === undefined) return "";
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function formatNumber(value: number | null, digits = 2): string {
  if (value === null || value === undefined) return "—";
  return Number.isInteger(value)
    ? value.toLocaleString("en-US")
    : value.toFixed(digits);
}

export function ExoplanetSection() {
  const [filters, setFilters] = useState({
    year: "",
    method: "",
    facility: "",
    hostname: "",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("disc_year");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const { setSelectedExoplanet, reducedMotion } = useStore();

  const activeFilterCount = [
    filters.year,
    filters.method,
    filters.facility,
    filters.hostname,
  ].filter(Boolean).length;

  const updateFilter = (key: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(0);
  };

  const filtered = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const hostQuery = filters.hostname.trim().toLowerCase();
    const data = EXOPLANETS.filter((e) => {
      if (
        query &&
        !e.pl_name.toLowerCase().includes(query) &&
        !e.hostname.toLowerCase().includes(query)
      )
        return false;
      if (filters.year && e.disc_year !== Number(filters.year)) return false;
      if (filters.method && e.disc_method !== filters.method) return false;
      if (filters.facility && e.disc_facility !== filters.facility)
        return false;
      if (hostQuery && !e.hostname.toLowerCase().includes(hostQuery))
        return false;
      return true;
    });

    data.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDir === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      const numA = Number(aVal);
      const numB = Number(bVal);
      return sortDir === "asc" ? numA - numB : numB - numA;
    });
    return data;
  }, [filters, sortKey, sortDir, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);
  const paged = filtered.slice(safePage * PER_PAGE, (safePage + 1) * PER_PAGE);
  const startRow = filtered.length === 0 ? 0 : safePage * PER_PAGE + 1;
  const endRow = Math.min((safePage + 1) * PER_PAGE, filtered.length);

  const clearFilters = () => {
    setFilters({ year: "", method: "", facility: "", hostname: "" });
    setSearchTerm("");
    setPage(0);
  };

  const exportCSV = useCallback(() => {
    const lines = [CSV_COLUMNS.map((col) => csvCell(col.label)).join(",")];
    for (const planet of filtered) {
      lines.push(CSV_COLUMNS.map((col) => csvCell(planet[col.key])).join(","));
    }
    const blob = new Blob([lines.join("\n") + "\n"], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "exoplanets-filtered.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [filtered]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(0);
  };

  const openGlobe = (planetName: string) => {
    setSelectedExoplanet(planetName);
    requestAnimationFrame(() => {
      document.getElementById("exoplanets")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const sortColumns: { key: SortKey; label: string }[] = [
    { key: "pl_name", label: "Name" },
    { key: "hostname", label: "Host" },
    { key: "disc_year", label: "Year" },
    { key: "disc_method", label: "Method" },
    { key: "pl_rade", label: "Radius" },
    { key: "pl_eqt", label: "Temp" },
    { key: "sy_dist", label: "Distance" },
  ];

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold tracking-wider"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#e8f0f8",
              }}
            >
              EXOPLANET <span style={{ color: "#00d4ff" }}>DATABASE</span>
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              {numberFormatter.format(filtered.length)} of{" "}
              {numberFormatter.format(EXOPLANETS.length)} confirmed exoplanets ·
              NASA Exoplanet Archive pscomppars, retrieved{" "}
              {EXOPLANET_META.retrievedAt}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="relative p-2 rounded-lg hover:bg-white/5"
              title="Filters"
              aria-label={`${showFilters ? "Hide" : "Show"} filters`}
              aria-expanded={showFilters}
            >
              <Filter size={16} color="#00d4ff" />
              {activeFilterCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full text-[9px] leading-[15px] text-center"
                  style={{
                    background: "#00d4ff",
                    color: "#05101f",
                    fontFamily: '"JetBrains Mono", monospace',
                  }}
                >
                  {activeFilterCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={exportCSV}
              disabled={filtered.length === 0}
              className="p-2 rounded-lg hover:bg-white/5 disabled:opacity-40"
              title="Export filtered rows as CSV"
              aria-label="Export filtered rows as CSV"
            >
              <Download size={16} color="#667788" />
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl mb-4"
          style={{
            background: "rgba(13, 27, 42, 0.6)",
            border: "1px solid rgba(0, 212, 255, 0.1)",
          }}
        >
          <Search size={14} color="#667788" aria-hidden="true" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0);
            }}
            placeholder="Search exoplanets by name or host star..."
            aria-label="Search exoplanets by name or host star"
            className="min-w-0 flex-1 bg-transparent outline-none text-sm text-white placeholder-gray-600"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setPage(0);
              }}
              aria-label="Clear search"
              className="p-1 rounded hover:bg-white/5"
            >
              <X size={12} color="#667788" />
            </button>
          )}
        </div>

        {/* Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl p-4 mb-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3"
            style={{
              background: "rgba(13, 27, 42, 0.6)",
              border: "1px solid rgba(0, 212, 255, 0.1)",
            }}
          >
            <select
              value={filters.year}
              onChange={(e) => updateFilter("year", e.target.value)}
              aria-label="Filter by discovery year"
              className="px-3 py-2 rounded-lg text-xs bg-transparent outline-none"
              style={{
                border: "1px solid rgba(0, 212, 255, 0.15)",
                color: "#aabbcc",
              }}
            >
              <option value="" style={{ background: "#0d1b2a" }}>
                All discovery years
              </option>
              {EXOPLANET_YEARS.map((y) => (
                <option key={y} value={y} style={{ background: "#0d1b2a" }}>
                  {y}
                </option>
              ))}
            </select>
            <select
              value={filters.method}
              onChange={(e) => updateFilter("method", e.target.value)}
              aria-label="Filter by discovery method"
              className="px-3 py-2 rounded-lg text-xs bg-transparent outline-none"
              style={{
                border: "1px solid rgba(0, 212, 255, 0.15)",
                color: "#aabbcc",
              }}
            >
              <option value="" style={{ background: "#0d1b2a" }}>
                All discovery methods
              </option>
              {EXOPLANET_METHODS.map((m) => (
                <option key={m} value={m} style={{ background: "#0d1b2a" }}>
                  {m}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={filters.hostname}
              onChange={(e) => updateFilter("hostname", e.target.value)}
              placeholder="Host star contains..."
              aria-label="Filter by host star"
              list="exoplanet-host-options"
              className="px-3 py-2 rounded-lg text-xs bg-transparent outline-none placeholder-gray-600"
              style={{
                border: "1px solid rgba(0, 212, 255, 0.15)",
                color: "#aabbcc",
              }}
            />
            <datalist id="exoplanet-host-options">
              {EXOPLANET_HOSTS.slice(0, 150).map((h) => (
                <option key={h} value={h} />
              ))}
            </datalist>
            <select
              value={filters.facility}
              onChange={(e) => updateFilter("facility", e.target.value)}
              aria-label="Filter by discovery facility"
              className="px-3 py-2 rounded-lg text-xs bg-transparent outline-none"
              style={{
                border: "1px solid rgba(0, 212, 255, 0.15)",
                color: "#aabbcc",
              }}
            >
              <option value="" style={{ background: "#0d1b2a" }}>
                All discovery facilities
              </option>
              {EXOPLANET_FACILITIES.map((f) => (
                <option key={f} value={f} style={{ background: "#0d1b2a" }}>
                  {f}
                </option>
              ))}
            </select>

            <div className="sm:col-span-2 md:col-span-4 flex items-center gap-2">
              <button
                type="button"
                onClick={clearFilters}
                className="px-6 py-2 rounded-lg text-xs tracking-wider"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  color: "#667788",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                CLEAR ALL
              </button>
              <span className="text-[10.5px] text-gray-600">
                Filters apply as you type or select. {activeFilterCount} active.
              </span>
            </div>
          </motion.div>
        )}

        {/* Table */}
        <div
          className="overflow-x-auto rounded-xl"
          style={{
            background: "rgba(13, 27, 42, 0.5)",
            border: "1px solid rgba(0, 212, 255, 0.08)",
          }}
        >
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.1)" }}>
                {sortColumns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={
                      sortKey === col.key
                        ? sortDir === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                    className="px-4 py-3 text-left text-[10px] tracking-[0.15em] uppercase"
                    style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="flex items-center gap-1 hover:text-white transition-colors"
                      style={{
                        color: sortKey === col.key ? "#00d4ff" : "#556677",
                      }}
                    >
                      {col.label}
                      {sortKey === col.key && (
                        <ArrowUpDown size={10} aria-hidden="true" />
                      )}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 && (
                <tr>
                  <td
                    colSpan={sortColumns.length}
                    className="px-4 py-10 text-center text-xs text-gray-500"
                  >
                    No confirmed planets match these filters yet. Try clearing
                    one or more filters.
                  </td>
                </tr>
              )}
              {paged.map((e) => (
                <tr
                  key={e.pl_name}
                  className="transition-colors hover:bg-white/[0.02]"
                  style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.04)" }}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <a
                        href={`https://exoplanetarchive.ipac.caltech.edu/overview/${encodeURIComponent(e.pl_name.replace(/\s/g, ""))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-cyan-300 hover:text-cyan-200 flex items-center gap-1"
                      >
                        {e.pl_name} <ExternalLink size={9} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => openGlobe(e.pl_name)}
                        className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-[9px] tracking-wider uppercase transition-colors hover:bg-cyan-300/10"
                        style={{
                          color: "#7e91a6",
                          border: "1px solid rgba(0, 212, 255, 0.12)",
                        }}
                        aria-label={`Open 3D globe for ${e.pl_name}`}
                        title="Open 3D globe"
                      >
                        <Globe2 size={10} aria-hidden="true" />
                        Globe
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400">
                    {e.hostname}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400">
                    {e.disc_year}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="text-[10px] px-2 py-1 rounded-full whitespace-nowrap"
                      style={{
                        background: "rgba(0, 212, 255, 0.08)",
                        color: "#88aacc",
                      }}
                    >
                      {e.disc_method}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">
                    {e.pl_rade !== null
                      ? `${formatNumber(e.pl_rade, 2)} R⊕`
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">
                    {e.pl_eqt !== null ? `${formatNumber(e.pl_eqt, 0)} K` : "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">
                    {e.sy_dist !== null
                      ? `${formatNumber(e.sy_dist, 1)} pc`
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          <span className="text-[10px] text-gray-600">
            Showing {numberFormatter.format(startRow)}–
            {numberFormatter.format(endRow)} of{" "}
            {numberFormatter.format(filtered.length)}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage(Math.max(0, safePage - 1))}
              disabled={safePage === 0}
              className="px-3 py-1 text-[10px] rounded disabled:opacity-40"
              style={{
                background: "rgba(255,255,255,0.03)",
                color: safePage === 0 ? "#334455" : "#8899aa",
              }}
            >
              PREV
            </button>
            <span
              className="text-[10px] text-gray-500"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              {safePage + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage(Math.min(totalPages - 1, safePage + 1))}
              disabled={safePage >= totalPages - 1}
              className="px-3 py-1 text-[10px] rounded disabled:opacity-40"
              style={{
                background: "rgba(255,255,255,0.03)",
                color: safePage >= totalPages - 1 ? "#334455" : "#8899aa",
              }}
            >
              NEXT
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
