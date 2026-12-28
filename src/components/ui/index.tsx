import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { toneStyle, type Tone } from "@/content/tones";

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cx("mx-auto w-full max-w-[76rem] px-5 sm:px-8", className)} {...props} />;
}

export function Section({
  light,
  tone,
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"section"> & { light?: boolean; tone?: Tone }) {
  return (
    <section
      className={cx("py-20 sm:py-28 lg:py-32", light && "light", className)}
      style={tone && toneStyle(tone)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  title,
  text,
  action,
  id,
}: {
  title: string;
  text?: string;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 id={id} className="display text-3xl sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {text && <p className="lead mt-5 max-w-xl text-lg text-muted">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 py-3 text-base font-semibold transition-colors duration-200";

export const buttonStyles = {
  primary: cx(buttonBase, "bg-accent text-on-accent hover:bg-accent-hover"),
  secondary: cx(buttonBase, "border border-line text-fg hover:border-muted hover:bg-raised"),
};

export function ButtonLink({
  href,
  variant = "primary",
  external,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const classes = cx(buttonStyles[variant], className);
  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={classes} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center font-semibold text-link underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
    >
      {children}
    </Link>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
