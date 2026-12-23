import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Maximize2, X } from 'lucide-react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  headerRight?: ReactNode;
  activeChip?: { label: string; color?: string; onRemove: () => void } | null;
  onInspect?: () => void;
  inspectPrompt?: { label?: string; onClick: () => void } | null;
  children: ReactNode;
  className?: string;
}

export function ChartCard({
  title,
  subtitle,
  headerRight,
  activeChip,
  onInspect,
  inspectPrompt,
  children,
  className = '',
}: ChartCardProps) {
  return (
    <section
      className={`obsidian-card relative flex flex-col p-5 sm:p-6 ${className}`}
    >
      {/* Card Header */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-[#F8FAFC] leading-snug">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-[12px] text-[#8B949E] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <AnimatePresence>
            {activeChip && (
              <motion.button
                key={activeChip.label}
                type="button"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.16 }}
                onClick={activeChip.onRemove}
                style={{
                  borderColor: activeChip.color ? `${activeChip.color}66` : 'rgba(99,102,241,0.5)',
                  backgroundColor: activeChip.color ? `${activeChip.color}1A` : 'rgba(29,34,56,0.9)',
                }}
                className="pressable inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11.5px] font-medium text-[#F8FAFC]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>{activeChip.label}</span>
              </motion.button>
            )}
          </AnimatePresence>

          {headerRight}

          {onInspect && (
            <button
              type="button"
              onClick={onInspect}
              aria-label={`${title} grafiğini detaylı incele`}
              className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E222E] bg-[#181C26] px-2.5 py-1.5 text-[11.5px] font-medium text-[#CBD5E1] hover:border-[#6366F1]/60 hover:bg-[#1D2238] hover:text-white"
            >
              <Maximize2 className="h-3 w-3 text-[#818CF8]" aria-hidden="true" />
              <span>İncele</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative flex-1 min-h-0">{children}</div>

      {/* Floating Action Pill when a segment on this chart is selected */}
      <AnimatePresence>
        {inspectPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 flex justify-end"
          >
            <button
              type="button"
              onClick={inspectPrompt.onClick}
              className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#6366F1]/70 bg-[#1D2238] px-3.5 py-1.5 text-[12px] font-semibold text-[#E0E7FF] shadow-[0_8px_24px_rgba(99,102,241,0.28)] hover:bg-[#252C49]"
            >
              <span>{inspectPrompt.label ?? 'Bu Bölümü Detaylı İncele'}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
