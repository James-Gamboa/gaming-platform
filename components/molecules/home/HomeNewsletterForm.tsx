"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type HomeNewsletterFormCopy = {
  emailPlaceholder: string;
  submit: string;
  a11yForm: string;
  a11yEmail: string;
  a11ySubmit: string;
};

export type HomeNewsletterFormProps = {
  copy: HomeNewsletterFormCopy;
  className?: string;
};

export const HomeNewsletterForm = ({
  copy,
  className,
}: HomeNewsletterFormProps) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form
      aria-label={copy.a11yForm}
      onSubmit={handleSubmit}
      className={cn(
        "relative w-full min-w-0 max-w-[386px] lg:max-w-[420px]",
        className,
      )}
    >
      <div className="relative flex h-12 w-full items-stretch overflow-hidden rounded-lg bg-[var(--color-text-primary)] shadow-inner ring-1 ring-white/10">
        <label htmlFor="home-newsletter-email" className="sr-only">
          {copy.a11yEmail}
        </label>
        <input
          id="home-newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={copy.emailPlaceholder}
          aria-label={copy.a11yEmail}
          className="min-w-0 flex-1 border-0 bg-transparent px-4 py-2 text-[0.8125rem] font-light text-[var(--color-text-inverse)] outline-none placeholder:text-[var(--color-text-muted)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand-primary)]"
        />
        <Button
          type="submit"
          aria-label={copy.a11ySubmit}
          className="m-1 shrink-0 rounded-md bg-[var(--color-brand-deep)] px-4 text-[0.8125rem] font-normal text-[var(--color-text-primary)] shadow-none hover:bg-[var(--color-brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-text-primary)] sm:px-5"
        >
          {copy.submit}
        </Button>
      </div>
    </form>
  );
};
