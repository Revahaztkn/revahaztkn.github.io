import { ContactPanel, PageHeader } from "@/components/sections/blocks";
import { Section } from "@/components/ui";
import { tones } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function ContactView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.contact.title} text={t.contact.text} tone={tones.blue} />
      <Section light>
        <ContactPanel locale={locale} formHeading />
      </Section>
    </>
  );
}
