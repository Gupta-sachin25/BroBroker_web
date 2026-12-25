import { useId, useMemo, useState } from "react";

export interface SuggestOption { value: string; hint?: string }

/**
 * Text input with a tap-friendly suggestion list. Replaces the native <datalist>,
 * which mobile browsers show unreliably (or not at all).
 */
export function Suggest({ id, value, onChange, options, placeholder, testid, className = "bz-input" }: {
  id?: string; value: string; onChange: (v: string) => void; options: SuggestOption[]; placeholder?: string; testid?: string; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const q = value.trim().toLowerCase();
  const shown = useMemo(() => {
    const starts = options.filter((o) => o.value.toLowerCase().startsWith(q));
    const rest = q ? options.filter((o) => !o.value.toLowerCase().startsWith(q) && o.value.toLowerCase().includes(q)) : [];
    return [...starts, ...rest].filter((o) => o.value.toLowerCase() !== q).slice(0, 50);
  }, [options, q]);

  return (
    <div className="relative">
      <input
        id={id} className={className} placeholder={placeholder} value={value} data-testid={testid}
        autoComplete="off" autoCorrect="off" role="combobox" aria-expanded={open && shown.length > 0} aria-controls={uid}
        onChange={(e) => { onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        // small delay so a tap on an option (a click) still lands before the list closes
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
      />
      {open && shown.length > 0 && (
        <ul id={uid} role="listbox" onMouseDown={(e) => e.preventDefault()} className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto overscroll-contain rounded-xl border border-[#E6CEAB] bg-[#FFFDF8] py-1 shadow-lg">
          {shown.map((o) => (
            <li key={o.value} role="option" aria-selected={false}
              className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 px-3 py-2 text-[15px] text-[#2B1D0E] hover:bg-[#FEF3C7] active:bg-[#FEF3C7]"
              // select on click (not pointerdown) so starting a scroll with a finger never picks an item
              onClick={() => { onChange(o.value); setOpen(false); }}>
              <span>{o.value}</span>{o.hint && <span className="shrink-0 text-xs text-[#7A6650]">{o.hint}</span>}
            </li>))}
        </ul>)}
    </div>
  );
}
