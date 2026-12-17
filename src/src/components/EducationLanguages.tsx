import { GraduationCap, Languages } from "lucide-react";
import { portfolio } from "@content/portfolio";
import { Card, CardContent } from "@/components/ui/card";

export function EducationLanguages() {
  const { education } = portfolio;

  return (
    <section
      id="education"
      className="border-b border-border bg-background-alt py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            Foundations
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {education.heading}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-5">
            <CardContent className="p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Education
              </div>
              <h3 className="mt-3 font-display text-xl font-extrabold text-navy">
                {education.degree.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-foreground">
                {education.degree.institution}
              </p>
              <p className="mt-2 font-mono text-xs font-semibold text-muted">
                Graduated {education.degree.year}
              </p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-7">
            <CardContent className="p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                <Languages className="h-4 w-4" aria-hidden="true" />
                Languages
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {education.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-border bg-background-alt/60 p-4"
                  >
                    <p className="font-display text-lg font-bold text-navy">
                      {lang.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-muted">
                      {lang.level}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
