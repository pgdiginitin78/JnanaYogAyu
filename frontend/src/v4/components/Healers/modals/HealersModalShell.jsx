import Modal from "@mui/material/Modal";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  CreditCard,
  Sparkles,
} from "lucide-react";
import CancelButtonModal from "../../../../components/common/buttons/CancelButtonModal";

export function FieldError({ error }) {
  if (!error?.message) return null;
  return <p className="text-red-600 text-[11px] mt-1">{error.message}</p>;
}

export function ChipToggleGroup({
  label,
  hint,
  options,
  selected = [],
  onChange,
  error,
}) {
  const toggleItem = (item) => {
    const exists = selected.includes(item);
    const next = exists
      ? selected.filter((v) => v !== item)
      : [...selected, item];
    onChange(next);
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-[#E5DAC1] space-y-2.5">
      <div>
        <p className="text-xs font-bold text-[#0F3D26]">{label}</p>
        {hint && <p className="text-[11px] text-[#0F3D26]/70 mt-0.5">{hint}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((item) => {
          const active = selected.includes(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggleItem(item)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                active
                  ? "border-[#0F3D26] bg-[#0F3D26] text-[#FAF5E8] shadow-sm"
                  : "border-[#E5DAC1] bg-[#FAF5E8] text-[#0F3D26] hover:border-[#C9A45C]"
              }`}
            >
              {active && <Check aria-hidden="true" className="w-3 h-3 text-[#C9A45C]" />}
              <span>{item}</span>
            </button>
          );
        })}
      </div>
      <FieldError error={error} />
    </div>
  );
}

export default function HealersModalShell({
  open,
  onClose,
  eyebrow,
  railTitle,
  railDescription,
  steps,
  currentStep,
  onStepSelect,
  summarySlot,
  stepSubtitle,
  children,
  onBack,
  onNext,
  onSubmit,
  isPaying = false,
  payableAmount = 0,
  freeSubmitLabel = "CONFIRM REGISTRATION",
  paidSubmitLabel,
  footerNote = "Office-hours support included",
  confirmation = null,
}) {
  const activeStepMeta = steps[currentStep - 1] || steps[0];
  const totalSteps = steps.length;
  const resolvedPaidLabel =
    paidSubmitLabel ||
    `PAY ₹${Number(payableAmount).toLocaleString("en-IN")} & SUBMIT`;

  return (
    <Modal
      open={open}
      onClose={onClose}
      className="flex items-center justify-center p-2 sm:p-4 z-50 overflow-y-auto"
      closeAfterTransition
      data-lenis-prevent="true"
    >
      <div
        data-lenis-prevent="true"
        className="relative w-full max-w-5xl max-h-[92vh] rounded-2xl shadow-2xl overflow-y-auto lg:overflow-hidden flex flex-col my-auto border border-[#EADFC7] bg-[#FBF8F1] focus:outline-none"
      >
        <CancelButtonModal onClick={onClose} />

        {confirmation ? (
          <div className="w-full p-6 sm:p-10 bg-gradient-to-b from-[#FCFAF3] via-[#F8F4E8] to-[#F2EDDB] text-[#0F3D26] flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#0F5A2F] to-[#06401F] border-[3px] border-[#C9A45C] shadow-lg flex items-center justify-center">
              <Check className="w-8 h-8 text-white" strokeWidth={3} />
            </div>

            <div className="space-y-1.5 max-w-xl">
              <p className="text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#7A5628]">
                {confirmation.eyebrow}
              </p>
              <h2 className="font-serif text-lg sm:text-xl md:text-2xl 2xl:text-3xl font-bold text-[#0F3D26]">
                {confirmation.title}
              </h2>
              <p className="text-[11px] sm:text-xs 2xl:text-sm text-[#0F3D26]/80 leading-relaxed">
                {confirmation.description}
              </p>
            </div>

            <div className="w-full max-w-2xl rounded-2xl border border-[#C9A45C]/45 bg-white p-4 sm:p-6 text-left shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] sm:text-xs 2xl:text-sm">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                  Reference ID
                </span>
                <span className="font-mono font-bold text-[#0F3D26]">
                  {confirmation.referenceId}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                  Settlement / Pass Status
                </span>
                <span className="font-mono font-semibold text-[#0F3D26]">
                  {confirmation.paymentRef}
                </span>
              </div>

              {confirmation.rows?.map((row) => (
                <div
                  key={row.label}
                  className={
                    row.fullSpan
                      ? "sm:col-span-2 border-t border-[#EDE5D5] pt-3"
                      : ""
                  }
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                    {row.label}
                  </span>
                  <span className="font-semibold text-[#0F3D26] leading-snug block">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F3D26] px-8 py-3 text-xs sm:text-sm font-semibold text-white border border-[#C9A45C] shadow-md hover:bg-[#0B3326] transition-colors cursor-pointer"
            >
              <span>RETURN TO HEALERS PAGE</span>
              <ArrowRight aria-hidden="true" className="w-4 h-4 text-[#C9A45C]" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[620px] max-h-none lg:max-h-[90vh] overflow-visible lg:overflow-hidden">
            <aside className="lg:col-span-4 bg-[#071E14] text-[#FAF5E8] p-6 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1B5137]/40">
              <div>
                <div className="flex items-center space-x-2 text-[#C9A45C] text-[10px] sm:text-[11px] 2xl:text-xs font-semibold tracking-widest uppercase mb-3">
                  <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>{eyebrow}</span>
                </div>
                <h2 className="font-serif text-lg sm:text-xl md:text-2xl 2xl:text-3xl font-bold text-white leading-tight mb-2">
                  {railTitle}
                </h2>
                <p className="text-white/75 text-[11px] 2xl:text-xs leading-relaxed mb-6">
                  {railDescription}
                </p>

                <div className="space-y-2.5">
                  {steps.map((item) => {
                    const isCompleted = currentStep > item.step;
                    const isCurrent = currentStep === item.step;
                    const StepIcon = item.icon;
                    return (
                      <button
                        key={item.step}
                        type="button"
                        disabled={item.step >= currentStep}
                        onClick={() => {
                          if (item.step < currentStep) onStepSelect(item.step);
                        }}
                        className={`w-full text-left flex items-start space-x-3 p-2.5 rounded-lg transition-all ${
                          isCurrent
                            ? "bg-white/10 border border-[#C9A45C]/50 shadow-sm"
                            : isCompleted
                              ? "opacity-90 cursor-pointer hover:bg-white/5"
                              : "opacity-60 cursor-default"
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                            isCompleted
                              ? "bg-[#C9A45C] text-[#071E14]"
                              : isCurrent
                                ? "border-2 border-[#C9A45C] text-[#C9A45C] bg-[#071E14]"
                                : "border border-white/30 text-white/60"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          ) : (
                            <StepIcon className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`text-xs font-semibold leading-tight ${
                              isCurrent ? "text-white" : "text-white/85"
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="text-[11px] text-white/60 truncate">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {summarySlot && (
                <div className="pt-5 mt-6 border-t border-white/15">
                  {summarySlot}
                </div>
              )}
            </aside>

            <div
              data-lenis-prevent="true"
              className="lg:col-span-8 p-6 lg:p-9 flex flex-col justify-between overflow-y-auto bg-[#FBF8F1] max-h-[85vh] lg:max-h-[90vh]"
            >
              <form
                onSubmit={onSubmit}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="mb-5 sm:mb-6 pr-8">
                    <span className="text-[10px] 2xl:text-[11px] font-bold text-[#7A5628] uppercase tracking-wider">
                      STEP {currentStep} OF {totalSteps}
                    </span>
                    <h3 className="font-serif text-base sm:text-lg md:text-xl 2xl:text-2xl text-[#0F3D26] font-bold mt-1 mb-1">
                      {activeStepMeta.label}
                    </h3>
                    <p className="text-[11px] 2xl:text-xs text-[#1B5137]/85">{stepSubtitle}</p>
                  </div>

                  {children}
                </div>

                <div className="pt-6 mt-6 border-t border-[#E5DAC1] flex items-center justify-between gap-3">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={onBack}
                      className="min-h-[40px] px-4 sm:px-5 rounded-lg bg-white hover:bg-[#F3EFE6] text-[#0F3D26] border border-[#E5DAC1] text-[11px] sm:text-xs 2xl:text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                    >
                      &lt; BACK
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 text-[11px] 2xl:text-xs text-[#7A5628]">
                      <Calendar aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>{footerNote}</span>
                    </div>
                  )}

                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={onNext}
                      className="min-h-[40px] px-5 sm:px-7 rounded-lg bg-[#C9A45C] hover:bg-[#B89248] text-[#071E14] text-[11px] sm:text-xs 2xl:text-sm font-bold shadow-md tracking-wide transition-colors cursor-pointer"
                    >
                      CONTINUE
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isPaying}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 rounded-lg bg-[#C9A45C] hover:bg-[#B89248] disabled:opacity-60 text-[#071E14] text-[11px] sm:text-xs 2xl:text-sm font-bold shadow-md tracking-wider transition-colors cursor-pointer"
                    >
                      {payableAmount > 0 ? (
                        <CreditCard aria-hidden="true" className="w-4 h-4" />
                      ) : (
                        <CheckCircle2 aria-hidden="true" className="w-4 h-4" />
                      )}
                      <span>
                        {isPaying
                          ? "OPENING CHECKOUT..."
                          : payableAmount > 0
                            ? resolvedPaidLabel
                            : freeSubmitLabel}
                      </span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
