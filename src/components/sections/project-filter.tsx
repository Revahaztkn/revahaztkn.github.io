"use client";

import { useState, type ReactNode } from "react";
import { Container, cx } from "@/components/ui";

type Props = {
  label: string;
  note: string;
  categories: { key: string; name: string }[];
  items: { key: string; category: string; node: ReactNode }[];
};

export function ProjectFilter({ label, note, categories, items }: Props) {
  const [active, setActive] = useState("all");
  return (
    <>
      <Container className="pb-8">
        <div role="group" aria-label={label} className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              aria-pressed={active === category.key}
              onClick={() => setActive(category.key)}
              className={cx(
                "min-h-11 rounded-full px-5 font-semibold transition-colors",
                active === category.key ? "bg-fg text-bg" : "bg-raised text-fg hover:bg-line",
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </Container>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.key} hidden={active !== "all" && item.category !== active}>
            {item.node}
          </li>
        ))}
      </ul>
      <Container>
        <p className="py-4 text-sm text-muted">{note}</p>
      </Container>
    </>
  );
}
