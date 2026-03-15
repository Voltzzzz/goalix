"use client";

import Link from "next/link";
import { LockKeyhole, Sparkles } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { PageContainer } from "@/components/shared/page-container";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function SignInPage() {
  const { labels } = useLocale();
  const signIn = labels.signIn;

  return (
    <PageContainer className="space-y-6 pt-8">
      <Card className="rounded-[34px] border-[rgba(25,242,138,0.12)] bg-[radial-gradient(circle_at_top_left,rgba(25,242,138,0.12),transparent_28%),linear-gradient(180deg,rgba(11,22,35,0.98),rgba(7,17,26,0.95))]">
        <CardContent className="grid gap-6 p-6 sm:p-7 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              <LockKeyhole className="size-4 text-[var(--accent)]" />
              {signIn.eyebrow}
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold text-white sm:text-5xl">
              {signIn.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/54">
              {signIn.description}
            </p>

            <div className="mt-6 rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                <Sparkles className="size-4 text-[var(--accent)]" />
                {signIn.helperTitle}
              </div>
              <div className="mt-4 space-y-3">
                {signIn.helperItems.map((item) => (
                  <div
                    key={item}
                    className="rounded-[18px] border border-white/8 bg-black/16 px-4 py-3 text-sm text-white/68"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
            <form className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-white/78">
                  {signIn.email}
                </label>
                <Input type="email" placeholder={signIn.emailPlaceholder} />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/78">
                  {signIn.password}
                </label>
                <Input type="password" placeholder={signIn.passwordPlaceholder} />
              </div>

              <Button type="submit" className="w-full">
                {signIn.continue}
              </Button>

              <Button type="button" variant="subtle" className="w-full">
                {signIn.google}
              </Button>

              <Button type="button" variant="ghost" className="w-full">
                {signIn.guest}
              </Button>
            </form>

            <div className="mt-5 border-t border-white/8 pt-5 text-center text-sm text-white/46">
              {signIn.noAccount}{" "}
              <Link href="/search" className="font-semibold text-white transition-colors hover:text-[var(--accent)]">
                {signIn.createAccount}
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
