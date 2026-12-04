import { getEducation } from "@/lib/db/queries";
import Link from "next/link";
import { SaveIcon, XIcon, ArrowUpRightIcon } from "@/components/icons";

export default async function AdminEducationEditPage({
  params,
}: {
  params: { id: string };
}) {
  const isNew = params.id === "new";
  const edu = await getEducation();
  const school = isNew ? null : edu.find((e) => e.id === parseInt(params.id, 10));

  const initialValues = school || {
    school: "",
    degree: "",
    period: "",
    location: "",
    detail: "",
    order: 0,
  };

  return (
    <main className="min-h-screen bg-bg text-ink">
      <nav className="container-x px-4 py-6 flex items-center justify-between">
        <Link
          href="/admin/education"
          className="flex items-center gap-2 font-mono font-semibold text-accent"
        >
          <ArrowUpRightIcon className="size-4" />
          Back to education
        </Link>
      </nav>

      <div className="container-x px-4 pb-12 max-w-2xl">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-2 mb-6">
          {isNew ? "Create Education" : "Edit Education"}
        </h2>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            const isNewProject = params.id === "new";

            try {
              const res = await fetch(
                isNewProject ? "/api/education" : "/api/education/" + school!.id,
                {
                  method: isNewProject ? "POST" : "PUT",
                  body: formData,
                }
              );
              if (res.ok) {
                window.location.href = "/admin/education";
              } else {
                alert("Failed to save");
              }
            } catch (err) {
              alert("Error: " + err);
            }
          }}
          className="space-y-6 rounded-2xl border border-line bg-surface p-6"
        >
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
              School
            </label>
            <input
              name="school"
              type="text"
              defaultValue={initialValues.school}
              required
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
              Degree
            </label>
            <input
              name="degree"
              type="text"
              defaultValue={initialValues.degree}
              required
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
              Period
            </label>
            <input
              name="period"
              type="text"
              defaultValue={initialValues.period}
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
              Location
            </label>
            <input
              name="location"
              type="text"
              defaultValue={initialValues.location}
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
              Details
            </label>
            <textarea
              name="detail"
              rows={4}
              defaultValue={initialValues.detail}
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
              Order
            </label>
            <input
              name="order"
              type="number"
              defaultValue={initialValues.order.toString()}
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-[#171208] hover:bg-accent-2 transition-colors"
            >
              <SaveIcon className="size-3.5" />
              {isNew ? "Create" : "Save"}
            </button>
            <Link
              href="/admin/education"
              className="rounded-full border border-line bg-surface-2 px-5 py-3 text-xs font-medium text-muted hover:border-accent/40 transition-colors"
            >
              <XIcon className="size-3.5" /> Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
