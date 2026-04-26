import { Skeleton } from "@/components/ui/skeleton";
import { Plane, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useGetFlights } from "../hooks/useQueries";
import type { Flight } from "../hooks/useQueries";

function getStatusMeta(status: string): {
  label: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
} {
  const s = status.toLowerCase().replace(/\s+/g, "");
  if (s === "boarding")
    return {
      label: "BOARDING",
      textClass: "status-boarding",
      bgClass: "status-boarding-bg",
      borderClass: "status-boarding",
    };
  if (s === "delayed")
    return {
      label: "DELAYED",
      textClass: "status-delayed",
      bgClass: "status-delayed-bg",
      borderClass: "status-delayed",
    };
  return {
    label: "ON TIME",
    textClass: "status-ontime",
    bgClass: "status-ontime-bg",
    borderClass: "status-ontime",
  };
}

const SAMPLE_FLIGHTS: Flight[] = [
  {
    flightNumber: "AF12037",
    destination: "Singapore",
    gate: "A12",
    departureTime: "12:00",
    status: "Boarding",
    boardingTime: "8:00pm",
  },
  {
    flightNumber: "AF13049",
    destination: "Sandakan",
    gate: "A12",
    departureTime: "12:00",
    status: "Delayed",
    boardingTime: "5:00pm",
  },
  {
    flightNumber: "AF13225",
    destination: "Portugal",
    gate: "A5",
    departureTime: "12:00",
    status: "Delayed",
    boardingTime: "2:00pm",
  },
  {
    flightNumber: "AR13003",
    destination: "Murawat",
    gate: "A17",
    departureTime: "12:00",
    status: "On Time",
    boardingTime: "7:00pm",
  },
  {
    flightNumber: "AR12371",
    destination: "Washington",
    gate: "A14",
    departureTime: "12:00",
    status: "On Time",
    boardingTime: "7:30pm",
  },
  {
    flightNumber: "AB14756",
    destination: "Corboral",
    gate: "A12",
    departureTime: "12:00",
    status: "On Time",
    boardingTime: "2:00pm",
  },
  {
    flightNumber: "AR13072",
    destination: "Washington",
    gate: "A17",
    departureTime: "12:00",
    status: "On Time",
    boardingTime: "1:10pm",
  },
  {
    flightNumber: "AR13941",
    destination: "Praska",
    gate: "A12",
    departureTime: "12:00",
    status: "On Time",
    boardingTime: "2:00pm",
  },
  {
    flightNumber: "AR13927",
    destination: "Sundesc",
    gate: "A12",
    departureTime: "12:00",
    status: "On Time",
    boardingTime: "1:10pm",
  },
  {
    flightNumber: "AR19312",
    destination: "Viernann",
    gate: "A9",
    departureTime: "13:00",
    status: "On Time",
    boardingTime: "1:10pm",
  },
];

function FlightRowSkeleton() {
  return (
    <div
      className="grid border-b"
      style={{
        gridTemplateColumns: "2fr 2fr 1fr 1.5fr 1.5fr 1.5fr",
        borderColor: "#1f2937",
        padding: "14px 16px",
      }}
    >
      {(["col-a", "col-b", "col-c", "col-d", "col-e", "col-f"] as const).map(
        (key) => (
          <Skeleton key={key} className="h-4 w-3/4 bg-white/5 rounded" />
        ),
      )}
    </div>
  );
}

export default function FlightBoard() {
  const [search, setSearch] = useState("");
  const { data: backendFlights, isLoading } = useGetFlights();

  const flights =
    backendFlights && backendFlights.length > 0
      ? backendFlights
      : SAMPLE_FLIGHTS;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return flights;
    return flights.filter(
      (f) =>
        f.flightNumber.toLowerCase().includes(q) ||
        f.destination.toLowerCase().includes(q),
    );
  }, [flights, search]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0b0f1a",
        color: "white",
        fontFamily: "var(--font-body, 'DM Sans', Arial, sans-serif)",
      }}
    >
      <div
        style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 20px 48px" }}
      >
        {/* Title */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <Plane
            size={26}
            style={{ color: "#3b82f6", transform: "rotate(45deg)" }}
          />
          <h1
            style={{
              fontSize: "1.75rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              margin: 0,
              fontFamily:
                "var(--font-display, 'General Sans', Arial, sans-serif)",
            }}
            data-ocid="flight-board.page"
          >
            Flight Departures
          </h1>
        </div>

        {/* Search */}
        <div className="relative mb-6" data-ocid="flight-board.search_input">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: "#6b7280" }}
          />
          <input
            type="text"
            placeholder="Search by flight number or destination…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px 10px 40px",
              borderRadius: 8,
              border: "1px solid #1f2937",
              background: "#111827",
              color: "white",
              fontSize: "0.875rem",
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.2s",
              fontFamily: "inherit",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "#3b82f6";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "#1f2937";
            }}
          />
        </div>

        {/* Table */}
        <div
          style={{
            background: "#111827",
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid #1f2937",
          }}
          data-ocid="flight-board.table"
        >
          {/* Header */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: "2fr 2fr 1fr 1.5fr 1.5fr 1.5fr",
              background: "#1f2937",
              padding: "14px 16px",
              borderBottom: "1px solid #374151",
            }}
          >
            {[
              "FLIGHT NO.",
              "DESTINATION",
              "GATE",
              "TIME",
              "STATUS",
              "BOARDING",
            ].map((col) => (
              <span
                key={col}
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "#9ca3af",
                  textTransform: "uppercase",
                }}
              >
                {col}
              </span>
            ))}
          </div>

          {/* Rows */}
          {isLoading ? (
            (["s1", "s2", "s3", "s4", "s5", "s6"] as const).map((key) => (
              <FlightRowSkeleton key={key} />
            ))
          ) : filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 gap-2"
              data-ocid="flight-board.empty_state"
            >
              <Plane size={36} style={{ color: "#374151" }} />
              <p style={{ color: "#6b7280", fontSize: "0.9rem" }}>
                No flights match your search
              </p>
            </div>
          ) : (
            filtered.map((flight, idx) => {
              const meta = getStatusMeta(flight.status);
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={`${flight.flightNumber}-${idx}`}
                  className="grid transition-smooth hover:bg-white/[0.03]"
                  style={{
                    gridTemplateColumns: "2fr 2fr 1fr 1.5fr 1.5fr 1.5fr",
                    padding: "13px 16px",
                    borderBottom:
                      idx < filtered.length - 1 ? "1px solid #1f2937" : "none",
                    background: isEven
                      ? "rgba(255,255,255,0.018)"
                      : "transparent",
                    alignItems: "center",
                  }}
                  data-ocid={`flight-board.item.${idx + 1}`}
                >
                  <span
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      letterSpacing: "0.02em",
                      fontFamily: "var(--font-mono, 'Geist Mono', monospace)",
                      color: "#e5e7eb",
                    }}
                  >
                    {flight.flightNumber}
                  </span>
                  <span style={{ fontSize: "0.875rem", color: "#d1d5db" }}>
                    {flight.destination}
                  </span>
                  <span
                    style={{
                      fontSize: "0.875rem",
                      color: "#9ca3af",
                      fontFamily: "var(--font-mono, monospace)",
                    }}
                  >
                    {flight.gate}
                  </span>
                  <span
                    style={{
                      fontSize: "0.875rem",
                      color: "#d1d5db",
                      fontFamily: "var(--font-mono, monospace)",
                    }}
                  >
                    {flight.departureTime}
                  </span>

                  {/* Status badge */}
                  <span>
                    <span
                      className={`${meta.textClass} ${meta.bgClass}`}
                      style={{
                        display: "inline-block",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        padding: "3px 10px",
                        borderRadius: 5,
                        border: "1px solid currentColor",
                        textTransform: "uppercase",
                      }}
                      data-ocid={`flight-board.status.${idx + 1}`}
                    >
                      {meta.label}
                    </span>
                  </span>

                  <span
                    style={{
                      fontSize: "0.875rem",
                      color: "#9ca3af",
                      fontFamily: "var(--font-mono, monospace)",
                    }}
                  >
                    {flight.boardingTime}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Flight count */}
        {!isLoading && filtered.length > 0 && (
          <p
            style={{
              textAlign: "right",
              marginTop: 10,
              fontSize: "0.75rem",
              color: "#4b5563",
            }}
          >
            {filtered.length} flight{filtered.length !== 1 ? "s" : ""} shown
          </p>
        )}

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            marginTop: 48,
            fontSize: "0.75rem",
            color: "#374151",
          }}
        >
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#4b5563", textDecoration: "underline" }}
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
