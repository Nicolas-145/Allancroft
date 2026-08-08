import { useEffect, useState } from "react";
import { HOURS, getSaturdayHours } from "../data/site";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import { formatHoursRange, type Locale } from "../i18n/utils";

interface Props {
  lang: Locale;
}

const SATURDAY_STANDARD = HOURS.find((r) => r.day === 6)!;

/**
 * Weekly hours list. Highlights today's row and resolves Saturday's
 * tire-season hours client-side, so the build day/date never gets baked in.
 */
export default function HoursTable({ lang }: Props) {
  const dict = lang === "fr" ? fr : en;
  const [today, setToday] = useState<number | null>(null);
  const [saturday, setSaturday] = useState(SATURDAY_STANDARD);
  const [tireInfoOpen, setTireInfoOpen] = useState(false);

  useEffect(() => {
    const now = new Date();
    setToday(now.getDay());
    setSaturday(getSaturdayHours(now));
  }, []);

  return (
    <div>
      {HOURS.map((row, i) => {
        const isToday = row.day === today;
        const isSaturday = row.day === 6;
        const effective = isSaturday ? saturday : row;
        const isClosed = effective.open === null;
        const isLast = i === HOURS.length - 1;
        const display = formatHoursRange(effective.open, effective.close, lang, dict.hours.closed);

        return (
          <div
            key={row.day}
            className={
              "px-4 py-2.5" +
              (isToday ? " rounded-xl bg-[#E97B36]/8" : !isLast ? " border-b border-gray-100" : "")
            }
          >
            <div className="flex items-center justify-between">
              <span className={isToday ? "font-semibold text-[#1F2D4F]" : "font-medium text-[#1F2D4F]/80"}>
                {dict.hours.days[row.day]}
              </span>
              <span
                className={
                  isToday ? "font-semibold text-[#1F2D4F]" : isClosed ? "text-[#DC143C]" : "text-gray-600"
                }
              >
                {display}
                {isSaturday && <sup className="ml-0.5">*</sup>}
              </span>
            </div>

            {isSaturday && (
              <>
                <p className="mt-1 text-right text-xs text-gray-400">
                  *{dict.hours.tireSeasonPrefix}{" "}
                  <button
                    type="button"
                    className="tire-season-word"
                    aria-expanded={tireInfoOpen}
                    aria-controls="tire-season-detail"
                    onClick={() => setTireInfoOpen((open) => !open)}
                  >
                    {dict.hours.tireSeasonWord}
                  </button>
                </p>
                <div
                  id="tire-season-detail"
                  className={"tire-season-detail" + (tireInfoOpen ? " is-open" : "")}
                  aria-hidden={!tireInfoOpen}
                >
                  <div>
                    <p className="mt-2 rounded-lg bg-[#FCE9DC]/50 p-3 text-left text-xs leading-relaxed text-[#1F2D4F]/80">
                      <strong className="block text-[#1F2D4F]">{dict.hours.tireSeasonQuestion}</strong>
                      {dict.hours.tireSeasonAnswer}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
