import { getSite, getSkills, getExperience, getEducation, getStats, getNav } from "@/lib/db/queries";
import Link from "next/link";

export default async function AboutPage() {
  const [site, skills, experience, education, stats, nav] = await Promise.all([
    getSite(),
    getSkills(),
    getExperience(),
    getEducation(),
    getStats(),
    getNav(),
  ]);

  const name = site?.name ?? "Ankit Bhalke";
  const role = site?.role ?? "Software Engineer";
  const email = site?.email ?? "bhalkeankit@gmail.com";
  const location = site?.location ?? "Pune, India";

  return (
    <main className="relative min-h-screen flex flex-col">
      <section className="relative scroll-mt-24 border-t border-line py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                01 — About
              </p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                About Me
              </h1>
            </div>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <div className="relative mt-8 flex items-end gap-4">
                  <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-2xl border border-accent/25 bg-accent-soft">
                    <span className="text-gradient font-mono text-3xl font-semibold">
                      AB
                    </span>
                  </div>
                  <div className="pb-1">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-2">
                      {name}
                    </p>
                    <p className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                      {role}
                    </p>
                    <p className="mt-1 text-[12px] text-muted">
                      Full-stack · realtime · security
                    </p>
                  </div>
                </div>

                <p className="relative mt-6 text-[13px] leading-6 text-muted">
                  I like the part of engineering where the product, the data
                  model, and the failure modes all have to agree.
                </p>

                <div className="relative mt-6 space-y-2 border-t border-line pt-5">
                  <div className="flex items-center justify-between gap-4 text-[12px]">
                    <span className="flex items-center gap-2 text-muted-2">
                      <span className="size-3.5 text-muted-2">📍</span> Location
                    </span>
                    <span className="text-right text-muted">{location}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 text-[12px]">
                    <span className="flex items-center gap-2 text-muted-2">
                      <span className="size-3.5 text-muted-2">📧</span> Email
                    </span>
                    <span className="text-right text-muted">{email}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 text-[12px]">
                    <span className="flex items-center gap-2 text-muted-2">
                      <span className="size-3.5 text-muted-2">💼</span> Currently
                    </span>
                    <span className="text-right text-muted">
                      {experience[0]?.role} · {experience[0]?.company}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 text-[12px]">
                    <span className="flex items-center gap-2 text-muted-2">
                      <span className="size-3.5 text-muted-2">🎓</span> Education
                    </span>
                    <span className="text-right text-muted">
                      {education[0]?.degree}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="mt-6 space-y-8 text-pretty text-[15px] leading-7 text-muted">
                <p>
                  I&apos;m Ankit, a computer science student at PW Institute of
                  Innovation in Pune. Most of what I build starts as a question
                  I can&apos;t answer from a tutorial: how does a school ERP keep
                  tenants apart? How does a call survive a dropped connection?
                  How do you encrypt a chat without trusting the server?
                </p>
                <p>
                  So far that has meant a multi-tenant school ERP on Next.js and
                  PostgreSQL, a WebRTC calling PWA with push notifications, and
                  an end-to-end encrypted collaboration platform. I care about
                  the unglamorous parts too — auth, tenant isolation, rate
                  limits, empty states, and what the UI does when the network
                  disappears.
                </p>
                <p>
                  Right now I&apos;m a {experience[0]?.role ?? "Full Stack Developer"} Intern at{" "}
                  {experience[0]?.company ?? "nwo"}, shipping real product
                  surface area. I&apos;m looking for SDE internships where I can
                  own real surface area and learn from people who have shipped
                  at scale.
                </p>
              </div>

              <div className="mt-12 border-t border-line pt-10">
                <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
                  Education
                </h3>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {education.map((school) => (
                    <div key={school.id} className="rounded-2xl border border-line bg-surface p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="text-[14px] font-medium">
                            {school.school}
                          </h4>
                          <p className="mt-1 text-[12px] text-accent">
                            {school.degree}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-2">
                          {school.period}
                        </span>
                      </div>
                      <p className="mt-3 text-[12px] leading-5 text-muted">
                        {school.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
