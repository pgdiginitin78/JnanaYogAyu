import Modal from "@mui/material/Modal";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, X } from "lucide-react";

const DIALOG_WIDTH_MAP = {
  sm: "sm:w-[440px]",
  md: "sm:w-[520px]",
  lg: "sm:w-[580px]",
  xl: "md:w-[660px]",
  "2xl": "md:w-[740px]",
  "3xl": "lg:w-[860px]",
};

export function FieldError({ error }) {
  if (!error?.message) return null;
  return (
    <p className="mt-1.5 inline-flex w-full items-center gap-1.5 rounded-lg border border-[#C9A45C]/40 bg-[#FAF5E8] px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold tracking-wide text-[#7A5628]">
      <AlertCircle
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-[#7A5628]"
      />
      <span>{error.message}</span>
    </p>
  );
}

export function EShopFormSection({ step, title, hint, children }) {
  return (
    <div className="rounded-2xl border border-[#EDE5D5] bg-[#FBF8F1]/75 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE5D5] pb-2.5">
        <div className="flex items-center gap-2.5">
          {step ? (
            <span className="inline-flex h-6 items-center rounded-md bg-[#0F3D26] px-2 font-mono text-[10px] font-bold text-[#E8C581] shrink-0">
              {step}
            </span>
          ) : (
            <span className="h-4 w-1 rounded-full bg-[#C9A45C] shrink-0" />
          )}
          <h4 className="font-serif text-sm sm:text-base 2xl:text-lg font-bold text-[#0F3D26]">
            {title}
          </h4>
        </div>
        {hint && (
          <span className="text-[10px] sm:text-[11px] font-semibold text-[#7A5628]">
            {hint}
          </span>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function EShopSlotSelector({ label, value, onChange, slots, error }) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#0F3D26]">
          {label}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {slots.map((slot) => {
          const isSelected = value === slot.value;
          return (
            <button
              key={slot.value}
              type="button"
              onClick={() => onChange(slot.value)}
              className={`rounded-2xl border p-3.5 text-left transition-all flex flex-col justify-between gap-1.5 cursor-pointer ${
                isSelected
                  ? "border-[#C9A45C] bg-[#0F3D26] text-[#FAF5E8] shadow-md ring-2 ring-[#C9A45C]/45"
                  : "border-[#0F3D26]/15 bg-[#FFFDF9] text-[#0F3D26] hover:border-[#C9A45C]"
              }`}
            >
              <span className="text-xs font-bold leading-snug">
                {slot.title}
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  isSelected ? "text-[#E8C581]" : "text-[#7A5628]"
                }`}
              >
                {slot.time}
              </span>
              <span
                className={`self-start rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  isSelected
                    ? "bg-[#C9A45C]/25 text-[#E8C581]"
                    : "bg-[#E6EFEA] text-[#0F3D26]"
                }`}
              >
                {slot.availability}
              </span>
            </button>
          );
        })}
      </div>
      <FieldError error={error} />
    </div>
  );
}

export default function EShopModalShell({
  open,
  onClose,
  badge,
  title,
  subtitle,
  maxWidthClass = "2xl",
  darkHeader = true,
  children,
}) {
  const widthKey = String(maxWidthClass || "2xl");
  const resolvedDialogWidth = DIALOG_WIDTH_MAP[widthKey] || "md:w-[740px]";

  const handleModalClose = (_event, reason) => {
    if (reason === "backdropClick" || reason === "escapeKeyDown") return;
    onClose?.();
  };

  return (
    <Modal
      open={open}
      onClose={handleModalClose}
      disableEscapeKeyDown
      closeAfterTransition
      className="flex items-center justify-center p-3 sm:p-4 z-50 overflow-y-auto"
    >
      <div
        data-lenis-prevent="true"
        className={`relative w-[calc(100vw-24px)] ${resolvedDialogWidth} max-h-[90vh] rounded-3xl border border-[#C9A45C]/45 bg-[#FFFDF9] overflow-y-auto shadow-[0_32px_90px_rgba(7,30,20,0.45)] focus:outline-none my-auto`}
      >
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <button
                type="button"
                onClick={() => onClose?.()}
                aria-label="Close modal"
                className="absolute top-3.5 right-3.5 z-50 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/90 text-[#0F3D26] shadow-sm transition-all hover:scale-105 hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] touch-manipulation cursor-pointer"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>

              <div
                className={`relative px-5 sm:px-8 pt-6 pb-5 border-b ${
                  darkHeader
                    ? "bg-gradient-to-br from-[#071E14] via-[#0B3326] to-[#12432D] border-[#C9A45C]/35 text-[#FAF5E8]"
                    : "bg-[#F9F6EE] border-[#EDE5D5] text-[#0F3D26]"
                }`}
              >
                {badge && (
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] ${
                      darkHeader
                        ? "border-[#C9A45C]/45 bg-[#C9A45C]/15 text-[#E8C581]"
                        : "border-[#0F3D26]/20 bg-[#E6EFEA] text-[#0F3D26]"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C9A45C]" />
                    <span>{badge}</span>
                  </span>
                )}
                {title && (
                  <h3
                    className={`mt-2.5 pr-10 font-serif text-lg sm:text-xl 2xl:text-2xl font-bold leading-snug ${
                      darkHeader ? "text-[#FAF5E8]" : "text-[#0F3D26]"
                    }`}
                  >
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p
                    className={`mt-1.5 text-[11px] sm:text-xs 2xl:text-sm leading-relaxed ${
                      darkHeader ? "text-[#FAF5E8]/80" : "text-[#0F3D26]/75"
                    }`}
                  >
                    {subtitle}
                  </p>
                )}
              </div>

              <div className="px-5 sm:px-8 py-5 sm:py-6">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
}
