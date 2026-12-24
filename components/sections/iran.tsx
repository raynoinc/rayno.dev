import type { ReactNode } from "react";
import { CalendarDays, CreditCard, MessageSquareText, TrendingUp, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

interface CardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
}

function Card({ icon: Icon, title, description, className, children }: CardProps) {
  return (
    <article className={cn("flex flex-col gap-6 rounded-[20px] border border-border bg-surface p-6 md:p-7", className)}>
      <div className="flex flex-1 flex-col items-start gap-2.5">
        <span className="flex size-11 items-center justify-center rounded-xl border border-border-brand bg-brand-tint">
          <Icon aria-hidden className="size-[22px] text-brand-fg" strokeWidth={1.75} />
        </span>
        <h3 className="pt-2 text-[19px] leading-[30px] font-bold text-text-primary">{title}</h3>
        <p className="text-[14.5px] leading-[26.8px] text-text-secondary">{description}</p>
      </div>
      {children}
    </article>
  );
}

/** Worked example of an indexed price. The amounts in content.ts must add up. */
function PriceRecipe() {
  const { pricing } = content.iran;
  return (
    <div className="flex-1 rounded-2xl bg-brand-tint p-4 md:p-5">
      <p className="text-[12.5px] leading-5 text-text-secondary">{pricing.sampleLabel}</p>
      <dl className="mt-3 rounded-xl border border-border bg-surface px-4 text-[14px]">
        {pricing.lines.map((line) => (
          <div key={line.label} className="flex items-center justify-between gap-3 border-b border-border-subtle py-3">
            <dt className="text-text-primary">
              {line.label} <span className="text-[12.5px] text-text-muted">({line.note})</span>
            </dt>
            <dd className="text-text-secondary">{line.value}</dd>
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-x-3 py-3.5 font-bold">
          <dt className="text-text-primary">{pricing.totalLabel}</dt>
          <dd className="text-brand-fg">{pricing.total}</dd>
        </div>
      </dl>
    </div>
  );
}

/** Built for Iran: indexed pricing, local gateways, SMS and Persian-first admin. */
export function Iran() {
  const { iran } = content;
  return (
    <section id="iran" className="relative bg-bg py-20 md:py-28">
      <div className="container">
        <SectionHeader eyebrow={iran.eyebrow} title={iran.title} subtitle={iran.subtitle} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <Card
            icon={TrendingUp}
            title={iran.pricing.title}
            description={iran.pricing.description}
            className="md:col-span-3 lg:flex-row lg:items-center lg:gap-10"
          >
            <PriceRecipe />
          </Card>
          <Card icon={CreditCard} title={iran.payments.title} description={iran.payments.description} />
          <Card icon={MessageSquareText} title={iran.messaging.title} description={iran.messaging.description} />
          <Card icon={CalendarDays} title={iran.persian.title} description={iran.persian.description} />
        </div>
      </div>
    </section>
  );
}
