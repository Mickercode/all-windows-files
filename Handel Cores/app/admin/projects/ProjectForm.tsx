"use client";

import { useActionState } from "react";
import {
  Checkbox,
  Field,
  Select,
  TextArea,
  TextInput,
} from "@/components/admin/Field";
import { AdminButton } from "@/components/admin/AdminButton";
import type { ProjectRow } from "@/lib/admin/queries";
import {
  createProject,
  deleteProject,
  updateProject,
} from "./actions";

type Props = { project?: ProjectRow };

export function ProjectForm({ project }: Props) {
  const isEdit = Boolean(project);
  const action = isEdit
    ? updateProject.bind(null, project!.slug)
    : createProject;

  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-8">
      <Section title="Basics">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Name" name="name" required>
            <TextInput
              id="name"
              name="name"
              defaultValue={project?.name}
              required
            />
          </Field>
          <Field
            label="Slug"
            name="slug"
            hint="URL identifier. Auto-generated from name if blank."
          >
            <TextInput
              id="slug"
              name="slug"
              defaultValue={project?.slug}
              placeholder="auto-from-name"
            />
          </Field>
          <Field label="Arm" name="arm" required>
            <Select id="arm" name="arm" defaultValue={project?.arm ?? "Core Studios"}>
              <option value="Core Studios">Core Studios</option>
              <option value="Core Labs">Core Labs</option>
            </Select>
          </Field>
          <Field label="Status" name="status" required>
            <Select id="status" name="status" defaultValue={project?.status ?? "Live"}>
              <option value="Live">Live</option>
              <option value="Building">Building</option>
              <option value="Completed">Completed</option>
            </Select>
          </Field>
          <Field label="Year" name="year" required>
            <TextInput
              id="year"
              name="year"
              type="number"
              min={2000}
              max={2100}
              defaultValue={project?.year ?? new Date().getFullYear()}
              required
            />
          </Field>
          <Field
            label="Featured order"
            name="featured_order"
            hint="Lower number = first on home Selected Work."
          >
            <TextInput
              id="featured_order"
              name="featured_order"
              type="number"
              defaultValue={project?.featured_order ?? ""}
            />
          </Field>
        </div>
        <div className="mt-4">
          <Checkbox
            label="Featured on home Selected Work"
            name="featured"
            defaultChecked={project?.featured}
          />
        </div>
        <Field
          label="Tagline"
          name="tagline"
          hint="One short line under the case study headline."
        >
          <TextInput
            id="tagline"
            name="tagline"
            defaultValue={project?.tagline ?? ""}
          />
        </Field>
        <Field label="Description" name="description" required hint="Single-line summary used on cards.">
          <TextArea
            id="description"
            name="description"
            rows={2}
            defaultValue={project?.description}
            required
          />
        </Field>
        <Field label="Tech tags" name="tech" hint="One per line.">
          <TextArea
            id="tech"
            name="tech"
            rows={4}
            defaultValue={(project?.tech ?? []).join("\n")}
            placeholder={"Next.js\nSupabase\nTailwind"}
          />
        </Field>
      </Section>

      <Section title="Images">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Cover URL" name="cover_url" hint="Used on cards. 16:9 ideal.">
            <TextInput
              id="cover_url"
              name="cover_url"
              defaultValue={project?.cover_url ?? ""}
              placeholder="/images/work/spacelogg-cover.png"
            />
          </Field>
          <Field label="Cover alt" name="cover_alt">
            <TextInput
              id="cover_alt"
              name="cover_alt"
              defaultValue={project?.cover_alt ?? ""}
            />
          </Field>
          <Field label="Hero URL" name="hero_url" hint="Used on case study page.">
            <TextInput
              id="hero_url"
              name="hero_url"
              defaultValue={project?.hero_url ?? ""}
            />
          </Field>
          <Field label="Hero alt" name="hero_alt">
            <TextInput
              id="hero_alt"
              name="hero_alt"
              defaultValue={project?.hero_alt ?? ""}
            />
          </Field>
        </div>
      </Section>

      <Section title="Case study content">
        <Field label="The problem" name="problem">
          <TextArea
            id="problem"
            name="problem"
            rows={4}
            defaultValue={project?.problem ?? ""}
          />
        </Field>
        <Field label="Constraints" name="constraints" hint="One per line.">
          <TextArea
            id="constraints"
            name="constraints"
            rows={4}
            defaultValue={(project?.constraints ?? []).join("\n")}
          />
        </Field>
        <Field label="Approach" name="approach">
          <TextArea
            id="approach"
            name="approach"
            rows={5}
            defaultValue={project?.approach ?? ""}
          />
        </Field>
        <Field
          label="What we built"
          name="built"
          hint='JSON array of {"label","body"} pairs.'
        >
          <TextArea
            id="built"
            name="built"
            rows={6}
            defaultValue={JSON.stringify(project?.built ?? [], null, 2)}
            className="font-mono text-xs"
          />
        </Field>
        <Field
          label="Gallery"
          name="gallery"
          hint='JSON array of {"url","alt"} pairs.'
        >
          <TextArea
            id="gallery"
            name="gallery"
            rows={5}
            defaultValue={JSON.stringify(project?.gallery ?? [], null, 2)}
            className="font-mono text-xs"
          />
        </Field>
        <Field label="What was difficult" name="hard_parts">
          <TextArea
            id="hard_parts"
            name="hard_parts"
            rows={4}
            defaultValue={project?.hard_parts ?? ""}
          />
        </Field>
        <Field label="Outcome" name="outcome">
          <TextArea
            id="outcome"
            name="outcome"
            rows={4}
            defaultValue={project?.outcome ?? ""}
          />
        </Field>
        <Field
          label="Metrics"
          name="metrics"
          hint='JSON array of {"value","label"} pairs. Shown above outcome in a lblue panel.'
        >
          <TextArea
            id="metrics"
            name="metrics"
            rows={5}
            defaultValue={JSON.stringify(project?.metrics ?? [], null, 2)}
            className="font-mono text-xs"
          />
        </Field>
        <Field
          label="Next case study slug"
          name="next_slug"
          hint="Slug of the project shown in the 'Next case study' link."
        >
          <TextInput
            id="next_slug"
            name="next_slug"
            defaultValue={project?.next_slug ?? ""}
          />
        </Field>
      </Section>

      {state?.error ? (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex gap-2">
          <AdminButton type="submit" disabled={pending}>
            {pending ? "Saving..." : isEdit ? "Save changes" : "Create project"}
          </AdminButton>
          <AdminButton href="/admin/projects" variant="secondary">
            Cancel
          </AdminButton>
        </div>
        {isEdit ? <DeleteButton slug={project!.slug} /> : null}
      </div>
    </form>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-sm font-medium text-black mb-5">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function DeleteButton({ slug }: { slug: string }) {
  return (
    <form
      action={deleteProject}
      onSubmit={(e) => {
        if (!confirm("Delete this project? This can't be undone.")) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      <AdminButton type="submit" variant="danger">
        Delete project
      </AdminButton>
    </form>
  );
}
