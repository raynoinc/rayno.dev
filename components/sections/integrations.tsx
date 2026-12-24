import { CreditCard, HardDrive, KeyRound, MapPin, MessageSquareText, Sparkles, Truck, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

type GroupKey = (typeof content.integrations.groups)[number]["key"];

const icons: Record<GroupKey, LucideIcon> = {
  payments: CreditCard,
  shipping: Truck,
  messaging: MessageSquareText,
  ai: Sparkles,
  storage: HardDrive,
  identity: KeyRound,
  maps: MapPin,
};

/** Integrations — every external service, grouped by category. Payments takes two columns. */
export function Integrations() {
  const { integrations } = content;
  return (
    <section id="integrations" className="relative border-y border-border-subtle bg-bg-alt py-20 md:py-28">
      <div className="container">
        <SectionHeader eyebrow={integrations.eyebrow} title={integrations.title} subtitle={integrations.subtitle} />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {integrations.groups.map((group) => {
            const Icon = icons[group.key];
            return (
              <li
                key={group.key}
                className={cn("flex flex-col gap-4 rounded-[20px] border border-border bg-surface p-5", group.key === "payments" && "sm:col-span-2")}
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border-brand bg-brand-tint">
                    <Icon aria-hidden className="size-5 text-brand-fg" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-base leading-7 font-bold text-text-primary">{group.title}</h3>
                </div>
                <p className="text-[13px] leading-6 text-text-muted">{group.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {group.services.map((service) => (
                    <li key={service} className="rounded-lg border border-border-brand bg-brand-tint px-2.5 py-1 text-[13px] leading-6 font-medium text-text-primary">
                      <bdi>{service}</bdi>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
