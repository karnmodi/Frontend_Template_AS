import { Button } from "@/components/Button";
import { Card, CardTitle, CardDescription } from "@/components/Card";

export default function Home() {
  return (
    <main className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-2xl space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-primary-600">
            Frontend Template
          </h1>
          <p className="mt-4 text-base text-neutral-600">
            Design tokens and Tailwind are wired. Components below use the
            design system from <code className="font-mono text-sm">design-tokens</code> and{" "}
            <code className="font-mono text-sm">docs/DESIGN_SYSTEM.md</code>.
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-neutral-900">
            Example components
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </section>

        <section>
          <Card>
            <CardTitle>Card with design tokens</CardTitle>
            <CardDescription>
              This card uses <code className="font-mono text-sm">bg-surface</code>,{" "}
              <code className="font-mono text-sm">rounded-lg</code>, and{" "}
              <code className="font-mono text-sm">shadow</code> from the theme.
              Copy this repo for new projects and adjust tokens per brand.
            </CardDescription>
          </Card>
        </section>
      </div>
    </main>
  );
}
