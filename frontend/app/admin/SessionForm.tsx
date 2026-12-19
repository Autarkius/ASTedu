"use client";

import { hourLabel, type CoveredItem, type StudySession } from "../lib/sessions";
import { HOURS } from "./session-draft";

const field = "st-input w-full px-3 py-2 text-[14px] text-ink outline-none";
const labelText = "mb-1 block text-[11px] text-ink-soft";

export default function SessionForm({
  value,
  onChange,
  onSave,
  onCancel,
  busy,
  isNew,
  error,
}: {
  value: StudySession;
  onChange: (next: StudySession) => void;
  onSave: () => void;
  onCancel: () => void;
  busy: boolean;
  isNew?: boolean;
  error?: string;
}) {
  function patch(changes: Partial<StudySession>) {
    onChange({ ...value, ...changes });
  }

  function patchItem(index: number, changes: Partial<CoveredItem>) {
    patch({
      covered: value.covered.map((item, position) =>
        position === index ? { ...item, ...changes } : item,
      ),
    });
  }

  function removeItem(index: number) {
    patch({ covered: value.covered.filter((_, position) => position !== index) });
  }

  function addItem() {
    patch({ covered: [...value.covered, { text: "", done: false }] });
  }

  return (
    <div className="st-card-sm bg-paper p-4">
      <p className="text-[11px] text-brass">
        {isNew ? "جلسة جديدة" : "تعديل الجلسة"}
      </p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className={labelText}>التاريخ</span>
          <input
            type="date"
            dir="ltr"
            value={value.date}
            onChange={(event) => patch({ date: event.target.value })}
            className={`${field} text-left`}
          />
        </label>

        <div>
          <span className={labelText}>الحالة</span>
          <div className="flex gap-2">
            {(
              [
                { key: "upcoming", text: "جاية" },
                { key: "done", text: "خلصت" },
              ] as const
            ).map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => patch({ status: option.key })}
                className={`h-10 flex-1 rounded-xl border-[2.5px] border-ink text-[13px] font-semibold ${
                  value.status === option.key
                    ? option.key === "upcoming"
                      ? "bg-sun"
                      : "bg-mint"
                    : "bg-parchment text-ink-soft"
                }`}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className={labelText}>بدأت</span>
          <select
            value={String(value.startHour)}
            onChange={(event) => patch({ startHour: Number(event.target.value) })}
            className={field}
          >
            {HOURS.map((hour) => (
              <option key={hour} value={hour}>
                {hourLabel(hour)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className={labelText}>خلصت (سيبه «—» لو لسه)</span>
          <select
            value={
              value.endHour === null || value.endHour === undefined
                ? ""
                : String(value.endHour)
            }
            onChange={(event) =>
              patch({
                endHour:
                  event.target.value === "" ? null : Number(event.target.value),
              })
            }
            className={field}
          >
            <option value="">—</option>
            {HOURS.map((hour) => (
              <option key={hour} value={hour}>
                {hourLabel(hour)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className={labelText}>عدد الأعضاء (فاضي = مش معروف)</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            dir="ltr"
            value={
              value.members === null || value.members === undefined
                ? ""
                : String(value.members)
            }
            onChange={(event) =>
              patch({
                members:
                  event.target.value === "" ? null : Number(event.target.value),
              })
            }
            className={`${field} text-left`}
          />
        </label>

        <label className="block">
          <span className={labelText}>المادة أو الكتاب</span>
          <input
            type="text"
            dir="auto"
            value={value.topic}
            onChange={(event) => patch({ topic: event.target.value })}
            className={field}
            placeholder="مثال: علم النحو والصرف"
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className={labelText}>سطر عن الجلسة (اختياري)</span>
        <textarea
          dir="auto"
          rows={2}
          value={value.note ?? ""}
          onChange={(event) => patch({ note: event.target.value })}
          className={field}
        />
      </label>

      <div className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] font-semibold">
            البنود ({value.covered.length})
          </span>
          <button
            type="button"
            onClick={addItem}
            className="st-btn st-btn-ghost-soft h-8 px-3 text-[11px]"
          >
            + بند
          </button>
        </div>

        <p className="mt-1 text-[11px] leading-6 text-ink-soft">
          علّم على البند اللي خلص، واكتب اللي فاضل من غير علامة.
        </p>

        <ul className="mt-2 space-y-2">
          {value.covered.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={item.done}
                onChange={(event) =>
                  patchItem(index, { done: event.target.checked })
                }
                aria-label={`البند ${index + 1} اتعلم عليه`}
                className="h-6 w-6 shrink-0 accent-[var(--mint)]"
              />
              <input
                type="text"
                dir="auto"
                value={item.text}
                onChange={(event) =>
                  patchItem(index, { text: event.target.value })
                }
                className={`${field} min-w-0 flex-1`}
                placeholder="اسم البند"
              />
              <button
                type="button"
                onClick={() => removeItem(index)}
                aria-label={`احذف البند ${index + 1}`}
                className="st-icon-btn h-9 w-9 shrink-0 text-[14px]"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {value.covered.length === 0 && (
          <p className="mt-2 text-[11px] text-ink-soft">
            مفيش بنود لسه. اضغط «+ بند».
          </p>
        )}
      </div>

      {error && (
        <p className="mt-3 rounded-xl border-[2.5px] border-ink bg-danger-bg px-3 py-2 text-[12px]">
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onSave}
          disabled={busy}
          className="st-btn st-btn-coral h-10 px-5 text-[13px] disabled:opacity-60"
        >
          {busy ? "بيحفظ…" : "حفظ"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={busy}
          className="st-btn st-btn-ghost-soft h-10 px-4 text-[12px] disabled:opacity-60"
        >
          إلغاء
        </button>
      </div>
    </div>
  );
}
