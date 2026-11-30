---
name: ojph-design-system
description: OnlineJobsPH (OJPH) design system rules for building UI with shadcn/ui + Tailwind CSS v4. Use whenever creating, editing, or reviewing any OnlineJobsPH screen, component, form, modal, card, or page — including picking colors, fonts, button sizes, text-field states, or spacing. Also use when installing OJPH components from the @ojph registry.
---

# OnlineJobsPH Design System

Build every OJPH interface from the `@ojph` shadcn registry components and the
semantic tokens below. Never hard-code hex values, font families, or radii.

## Setup (once per app)

```jsonc
// components.json
"registries": { "@ojph": "https://oj-design-system.vercel.app/r/{name}.json" }
```

```bash
npx shadcn@latest add @ojph/all        # theme + fonts + every component
npx shadcn@latest add @ojph/button     # or one at a time
```

Light theme only. Add `<Toaster />` (from `@/components/ui/sonner`) and
`<TooltipProvider>` once in the root layout.

## Color tokens (use as Tailwind utilities)

| Need | Class | Value |
|---|---|---|
| Primary CTA / links / active | `bg-primary` `text-primary` | #003399 |
| Primary hover / pressed | `bg-primary-hover` / `bg-primary-active` | #00297A / #002060 |
| Soft button, tinted section bg | `bg-secondary` + `text-secondary-foreground` | #F2F6FD + #003399 |
| Brand accent (promo, upgrade, featured) | `bg-highlight` + `text-highlight-foreground` | #4A9A35 + #FFFFFF |
| Accent-tinted background | `bg-highlight-subtle` | #F7FAF5 |
| Body & heading text | `text-foreground` | #1A1A1A |
| Descriptions, captions, helper text | `text-muted-foreground` | #6B6B6B (#525F7A inside `data-surface="tinted"`) |
| Dividers, card borders | `border-border` / `<Separator />` | #EEEEEE |
| Text-field fill / border | `bg-field` / `border-field-border` | #F7F7F7 / black 5% |
| Modal backdrop | `bg-overlay` | black 50% |
| Success | `text-success` `bg-success-subtle` `border-success-border` | #397D29 / #F7FAF5 / #C9E6BD |
| Warning | `text-warning` `bg-warning-subtle` `border-warning-border` | #B54708 / #FFFAEB / #FEDF89 |
| Error / destructive | `text-destructive` `bg-destructive-subtle` `border-destructive-border` | #D92D20 / #FEF3F2 / #FECDCA |
| Info | `text-info` `bg-info-subtle` `border-info-border` | #0D45A8 / #F2F6FD / #C7D5EF |

| Premium plan accent | `bg-premium` + `text-premium-foreground` · `bg-premium-subtle` + `text-premium-subtle-foreground` · `border-premium-border` | #5819BC + #FFFFFF · #F7F3FD + #48149B · #DCCAF6 |
| Charts (series 1–5) | `bg-chart-1` … `bg-chart-5` (or `var(--chart-n)`) | #003399 · #5819BC · #96AFE0 · #BE9DEE · #8F8F8F |

**Expressive palette (yellow + purple).** Two extra scales for warmth and data, never for UI controls or status:
- **Purple** (`purple-50…900`, brand swatch `purple-600` #5819BC, white text 9.2:1): charts (`chart-*`), category tags (`<Badge variant="tag">`) and the Premium plan (`<Badge variant="premium">`, `premium-*` tokens). Never buttons, links, focus rings or alerts — next to brand blue it reads as "the wrong blue".
- **Yellow** (`yellow-50…900`, brand swatch `yellow-300` #FFD183, dark text only — 12:1 with #1A1A1A, white fails): a secondary accent inside illustrations (small details — a clasp, a star, a highlight, about 10% of the art at most) and warm backgrounds on marketing surfaces (`yellow-50`/`100`). Never for warnings or status — that's amber (`warning`) — and never on a button or as text.
- Green stays the only accent in product UI (upgrade/promo = `highlight`). Don't introduce teal or other new hues.

Gotchas:
- **`bg-highlight` + `text-highlight-foreground` is white-on-green at 3.5:1** — passes AA Large (3:1) but not full WCAG AA (4.5:1). Use it for short, bold labels (badges, CTAs), not for anything accessibility-critical or paragraph-length.
- **Nested fills stay in one color family.** A fill on top of a tinted or grey surface is either white or the same hue a step deeper: on the grey field fill `bg-field` (#F7F7F7) use `bg-background` (+ `border`) or a darker grey; on `bg-secondary` (#F2F6FD) use white or `bg-accent` (#E6EDF8). Never a light tint of one hue on a light surface of another (e.g. `bg-secondary` circle on a `bg-field` drop area): almost the same lightness, different hue, so it looks like a mistake. On white, any `*-subtle`/`secondary` tint is fine.
- shadcn's `accent` token is the **menu hover surface** (#E6EDF8), not the brand green. The green is `highlight`.
- Tailwind's `blue-*`, `green-*`, `gray-*`, `red-*`, `amber-*`, `yellow-*`, `purple-*` scales are replaced with brand values (e.g. `blue-700` = #003399). Prefer semantic tokens; primitives are for illustration only.

## Typography

One family: **Figtree**. Headings: **Figtree SemiBold** (`font-heading`). Everything else: Figtree Regular/Medium (`font-sans`, the default). Never add a second typeface.
Use the composite `type-*` utilities — they set family, weight, size, line-height, tracking:

| Class | Spec | Use |
|---|---|---|
| `type-display` | 56/64 (40/48 mobile) | Hero headline |
| `type-h1` | 40/48 (32/40 mobile) | Page title |
| `type-h2` | 32/40 (28/36 mobile) | Section title |
| `type-h3` | 24/32 | Sub-section |
| `type-h4` | 20/28 | Card & modal titles |
| `type-h5` / `type-h6` | 18/24 · 16/24 | Small group titles |
| `type-body-lg` | 18/28 | Lead paragraphs |
| `type-body` | 16/24 | Default body, field values |
| `type-body-sm` | 14/20 | Card descriptions, helper text |
| `type-label` | 14/20 medium | Form labels |
| `type-caption` | 12/16 | Metadata, timestamps |

Pair with a color: `className="type-body-sm text-muted-foreground"`.

## Radius & spacing

- `rounded-xl` = **12px** → buttons (lg/md/sm), cards, text fields, modals, menus.
- `rounded-lg` = 8px → xs buttons, menu items. `rounded-full` → badges, avatars.
- Card & modal padding 24px (`p-6`), small card 16px. Stack with `flex flex-col gap-*` — never `space-y-*`.

## Elevation & motion

Five shadow levels (soft, navy-tinted, two layers each). Pick by how high the thing sits. Never use Tailwind's `shadow-sm/md/lg/xl` or a custom `shadow-[…]`.

| Class | Use |
|---|---|
| `shadow-1` | Raised: sticky bars, hovered cards, active tab, switch thumb |
| `shadow-2` | Dropdowns, menus, select, multi-select |
| `shadow-3` | Popovers, date picker |
| `shadow-4` | Toasts, dragged items, floating panels |
| `shadow-5` | Dialogs, alert dialogs, sheets |

Cards at rest have a border, no shadow. Motion: `duration-instant` 100ms (press/hover feedback) · `duration-fast` 150ms (color, opacity, small icons) · `duration-base` 200ms (menus, popovers) · `duration-slow` 300ms (dialogs, sheets). Easing: `ease-out` for UI by default, `ease-in-out` for movement across the screen, `ease-spring` only for small things (tab indicator, switch thumb).

## Illustration

Standard: **unDraw** (undraw.co) — flat shapes, one accent, soft grays, people doing the task. Nothing else (no 3D, photos, other packs).

- Set unDraw's color picker to **#003399** before downloading; keep its grays. Optionally recolor one or two small details (a clasp, a star, a highlight) to the expressive yellow **#FFD183** (`yellow-300`) for warmth — about 10% of the art at most, never the main subject (see `saved-jobs.svg`). Save as `public/assets/illustrations/<name>.svg`.
- Render with `<Illustration src="/assets/illustrations/<name>.svg" size="sm" | "md" | "lg" />` (`@/components/ui/illustration`): `sm` 96px in cards/dialogs, `md` 160px page empty states and confirmations (default), `lg` 240px full-page states (404, errors, onboarding). `alt=""` by default — the heading next to it carries the meaning.
- In empty states put it in `<EmptyMedia>` (default variant); small lists and panels keep `EmptyMedia variant="icon"`.
- One per screen, always with a heading + one sentence (+ next step). Only on white or #F2F6FD — never on brand blue (UpgradeBanner) or in dense UI (tables, rows, forms, toasts).
- License: free to use in our products, no attribution. **Don't** add unDraw SVGs to the registry or share them as a pack — each app downloads its own.

Recommended pieces (unDraw title → file → moment):

| unDraw title | File | Use for |
| --- | --- | --- |
| Hiring | `hiring.svg` | Employer: job post is live |
| Resume folder | `resume-folder.svg` | Employer: no applications yet |
| Person Search | `person-search.svg` | Employer: worker search, no matches |
| Agreement | `agreement.svg` | Employer: worker hired |
| Online Payments | `online-payments.svg` | Employer: checkout / payment confirmed (`sm`) |
| Job hunt | `job-hunt.svg` | Jobseeker: no jobs match filters |
| Saved jobs (custom, not on unDraw) | `saved-jobs.svg` | Jobseeker: no bookmarked jobs |
| Online resume | `online-resume.svg` | Jobseeker: complete your profile |
| Message Sent | `message-sent.svg` | Jobseeker: application sent |
| Money Received | `money-received.svg` | Jobseeker: payment received |
| Security On | `security-on.svg` | Jobseeker: safety tips (`sm`) |
| Welcome Aboard | `welcome-aboard.svg` | Both: first visit (`lg`) |
| Empty Mailbox | `empty-mailbox.svg` | Both: empty inbox/folder |
| Online learning | `online-learning.svg` | Both: Education, Learn to Outsource |
| Time Management | `time-management.svg` | Both: Timeproof, no time logged |
| Page not found / Server down / Connection lost | `page-not-found.svg` / `server-down.svg` / `connection-lost.svg` | 404 / 500 / offline (`lg`) |

## Button

`import { Button } from "@/components/ui/button"`

| size | height | when |
|---|---|---|
| `lg` | 56px | Standalone CTA in a page section with **no container** |
| `md` (default) | 48px | CTA **inside** a card, modal, form, or any container |
| `sm` | 40px | Secondary / toolbar / table actions |
| `xs` | 32px | Dense UI only |
| `icon-lg` `icon` `icon-sm` `icon-xs` | 56/48/40/32 square | Icon-only (always add `aria-label`) |

Variants: `default` (blue, **one per view**), `secondary` (#F2F6FD), `outline`
(blue border — cancel/alternative), `ghost`, `highlight` (green — promo/upgrade),
`highlight-subtle` (soft green — jobseeker-side secondary, e.g. "Find jobs"),
`inverse` (white with blue text — the CTA on brand-blue surfaces such as UpgradeBanner),
`destructive` (confirming a delete), `link`.

**Second action = `secondary`, not `ghost`.** Next to a primary button (empty states, cards,
dialogs, page headers) the other action is `variant="secondary"`. Use `ghost` only when the
page already has a secondary button and you need a third, quieter one.

```tsx
<Button size="lg">Post a job</Button>              // hero / section
<Button>Apply now</Button>                          // inside a card
<Button><PlusIcon data-icon="inline-start" />Add</Button>
<Button disabled><Spinner data-icon="inline-start" />Saving…</Button> // loading
```

No `isLoading` prop. No sizing classes on icons inside buttons.

Press feedback is built in ("press and spring back", CSS transitions driven by a `data-pressed` attribute, no animation library): on press the button sinks to `scale(0.97)` in 100ms (`cubic-bezier(0.23, 1, 0.32, 1)`), on release it springs back in 380ms on an overshoot curve (`cubic-bezier(0.34, 1.56, 0.64, 1)`). It reacts to pointer and Enter/Space, releases on pointer up, leave, cancel and blur, gives a light haptic on touch, and never delays the click. Reduced motion swaps the scale for a 100ms opacity dip to 0.7. Not on `link` or disabled buttons. Hover/color changes stay 150ms `ease`. Button is a client component. Don't add extra press animations, `active:scale-*` classes or an animation library for it.

## Text fields

48px tall, `bg-field` #F7F7F7, 1px black/5% border, 12px radius. States are
built in — drive them with attributes, not classes:

| State | How |
|---|---|
| Hover | automatic (border → black/16%) |
| Focused | automatic (white fill, #003399 border, 2px blue/10% ring) |
| Error | `aria-invalid` on the control + `data-invalid` on `Field` + `<FieldError>` |
| Disabled | `disabled` on the control + `data-disabled` on `Field` (#EEEEEE fill) |
| Read-only | `readOnly` (white fill, divider border) |
| Required | `<FieldLabel required>` **and** `required` on the control |
| Optional | `<FieldLabel optional>` → “(Optional)” |
| Helper icon by label | `<FieldLabel info="Tooltip text">` |
| Helper icon in field | `<InputGroupAddon align="inline-end"><FieldInfo>…</FieldInfo></InputGroupAddon>` |
| Helper text | `<FieldDescription>` |

```tsx
<FieldGroup>
  <Field data-invalid>
    <FieldLabel htmlFor="email" required info="We never share your email.">Email</FieldLabel>
    <InputGroup>
      <InputGroupAddon><MailIcon /></InputGroupAddon>
      <InputGroupInput id="email" type="email" aria-invalid required />
    </InputGroup>
    <FieldError>Enter a valid email address.</FieldError>
  </Field>
</FieldGroup>
```

- Forms: `FieldGroup` + `Field`. Checkbox/radio groups: `FieldSet` + `FieldLegend`.
- Icons/buttons/prefixes inside a field → `InputGroup` + `InputGroupAddon` + `InputGroupInput` (never raw `Input` inside `InputGroup`).
- `Select` (`SelectTrigger`) and `Textarea` share the exact same field surface.
- **Compact density (40px).** Put `data-density="compact"` on a filter sidebar, toolbar, or dense form and every Input/Select/Textarea/InputGroup inside becomes 40px (default is 48px). Use `size="sm"` (40px) buttons in the same area. Don't set field heights with `h-*` classes.
- **On tinted/colored backgrounds, fields turn white and muted text turns blue-grey (#525F7A).** Put `data-surface="tinted"` on any colored container (`bg-secondary`, `bg-primary`, etc.) and every field inside gets a white fill instead of #F7F7F7, and `neutral` badges (label chips) turn white with a #EEEEEE border so they don't vanish into the tint. `<Card variant="secondary">` does this automatically; a regular `<Card>` resets to gray, so the nearest surface always wins. Never override the fill with `bg-*` classes.

## Multi-select

`import { MultiSelect } from "@/components/ui/multi-select"`: pick several items from a long list with search (skills, languages, categories). Use it inside a `Field` like any input.

```tsx
<Field>
  <FieldLabel htmlFor="skills">Skills needed</FieldLabel>
  <MultiSelect id="skills" options={skills} value={value} onValueChange={setValue}
    placeholder="Choose skills" searchPlaceholder="Search skills" maxSelected={5} creatable />
  <FieldDescription>Workers with these skills see your job first.</FieldDescription>
</Field>
```

- `options` is `{ value, label }[]`; `value` is `string[]`.
- Chips are purple (`chip="tag"`, default). `chip="secondary"` gives soft blue, but only use it where purple would clash.
- **One line on wide fields** (chips truncate). Under 24rem of field width (phones) the chips wrap and the field grows taller; every chip stays visible.
- `maxShown` (default 3) collapses the rest into "+N more"; `maxSelected` caps the choice and disables the other options; `creatable` adds "Add “…”" for items not in the list.
- Same field surface and states as `Input` (48px, 40px under `data-density="compact"`, `aria-invalid` for errors, white on `data-surface="tinted"`).
- Fewer than ~7 options that all fit → use checkboxes instead. One choice → `Select`.

## File upload

`import { FileUpload, FileUploadItem } from "@/components/ui/file-upload"`: pick or drop files. It checks type and size, then hands accepted files to `onFilesAdded` and failures to `onFilesRejected` (`{ file, reason }[]`). Uploading is up to the app.

```tsx
<Field>
  <FieldLabel htmlFor="resume">Resume</FieldLabel>
  <FileUpload id="resume" accept=".pdf,.doc,.docx" maxSize={5 * 1024 * 1024} multiple
    hint="PDF or Word, up to 5 MB each" onFilesAdded={upload} onFilesRejected={showErrors} />
</Field>
<ul className="flex flex-col gap-2">
  <li><FileUploadItem name={f.name} size={f.size} progress={pct} error={err} previewUrl={thumb} onRemove={…} /></li>
</ul>
```

- `variant="dropzone"` (default): dashed area on the field fill, white icon circle. Use when the file is the main input of a form (resume, ID proof, job attachments).
- `variant="compact"`: one outline `sm` button ("Attach a file" / "Attach files"). Use in dense UI: message composer, settings rows, filters.
- Always set `accept`, `maxSize` and a `hint` that says both ("PDF or Word, up to 5 MB").
- List each file under the field with `FileUploadItem`: `progress` 0–100 while uploading (100 = done), `error` for a failed or rejected file (red row), `previewUrl` for an image thumbnail. Stack with `flex flex-col gap-2`.
- Errors via `aria-invalid` on `FileUpload` + `data-invalid` on `Field`, same as inputs.

## Stepper

`import { Stepper } from "@/components/ui/stepper"`: where you are in a multi-step flow (post a job, sign up, ID verification). Numbered circles joined by a line: done steps get a check, the current step is outlined in blue, upcoming steps are grey.

```tsx
<Stepper steps={[{ title: "Job details", description: "Title and type" }, …]}
  current={step} aria-label="Post a job" />                     // horizontal, top of the form
<Stepper steps={steps} current={step} orientation="vertical" /> // side panel, longer flows
```

- `current` is 0-based. `showDescriptions={false}` hides the second line.
- Not clickable. Always pair it with Back (`outline`) and Continue (`default`) buttons; the last step's button names the action ("Post job").
- Horizontal turns into "Step 2 of 4 · Skills" below 40rem automatically; don't build a separate mobile version.
- 3–6 steps. One stepper per page.

## Search field

Every search box: worker search, job search, "Search your posts", inbox, filters. `import { SearchField } from "@/components/ui/search-field"`

```tsx
<SearchField
  placeholder="Search workers by skill or title"
  value={q} onValueChange={setQ}          // or defaultValue (uncontrolled)
  onSearch={(q) => router.push(`/workers?q=${q}`)}   // Enter
  loading={isFetching}                    // spinner replaces the magnifier
/>
<SearchField size="compact" placeholder="Search your posts" />   // 40px, toolbars & filter bars
```

- Built on `InputGroup`: same surface, states and white-on-tinted fill as every text field. Don't rebuild search from `InputGroup` + `SearchIcon`.
- Clear (×) button appears once there's text; Escape also clears. `role="search"` is on the wrapper; `aria-label` defaults to the placeholder.
- `size="compact"` (40px) next to `sm` buttons; default 48px on search pages and forms.

## Date picker

`import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"`

```tsx
<DatePicker id="start" value={date} onValueChange={setDate} disabled={{ before: today }} clearable />
<DateRangePicker id="period" value={range} onValueChange={setRange} presets clearable />  // range: { from?, to? }
<DateRangePicker standalone value={range} onValueChange={setRange} presets />             // no field beside it
```

- **Single** for one day (start date, deadline); **range** for periods (timesheets, reports, payments).
- **Height:** next to text fields it matches them — 48px, or 40px under `data-density="compact"`. On its own (report header, toolbar) add `standalone`: 40px on phones, 48px from 48rem up. Never set `h-*`.
- Range shows 2 months from 40rem up (`months={1}` to force one). `presets` adds Today / Last 7 days / Last 30 days / This month / Last month, or pass `[{ label, range: () => ({ from, to }) }]`.
- Dates read "Nov 25, 2026"; ranges "Nov 22 – 28, 2026". Use `formatDate` / `formatDateRange` wherever you print them.
- Week starts Sunday (`weekStartsOn={1}` for Monday). Wrap in `Field` + `FieldLabel` like any field; errors use `aria-invalid`.

## Card

```tsx
<Card>                    {/* white, #EEEEEE border, 12px radius, 24px padding */}
  <CardHeader>
    <CardTitle>Senior Virtual Assistant</CardTitle>   {/* type-h4 */}
    <CardDescription>Posted 2 days ago</CardDescription>
    <CardAction><Badge variant="success">Active</Badge></CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter><Button>View applicants</Button></CardFooter>  {/* md buttons */}
</Card>
```

`variant="secondary"` → #F2F6FD tinted card, no border. `size="sm"` → 16px padding.

## Worker profile card

For worker search results. `import { WorkerProfileCard } from "@/components/ui/worker-profile-card"`

```tsx
<WorkerProfileCard
  name={worker.name} nameHidden={!isPaid} title={worker.title}
  avatarSrc={worker.photoUrl} idProofScore={worker.idProof}
  lookingFor="Full-time work (8 hours/day) at $6.25/hour ($1100/month)"
  education="Bachelors Degree" lastActive="Yesterday"
  description={worker.bio} skills={[{ name: "Graphic Design", experience: "< 6 months" }]}
  profileHref={`/workers/${worker.id}`} pinned={pinned} onPinnedChange={setPinned}
/>
```

- Stack results with `flex flex-col gap-4`.
- Saved-worker lists (Pinned, Hired) offer a Cards / Compact switch (`ViewSwitch`) on desktop; compact is a `DataList` (see Lists & tables). **Phones always show the compact rows, with no switch.**
- 32px padding inside (roomier than a regular 24px card — it carries a lot of detail).
- White header row with a thin divider under it — no tinted band, so it reads on white and on light-blue (`bg-secondary`) pages alike.
- `nameHidden` only blurs visually — for free accounts, send a placeholder name from the server, not the real one.

## Job post card

Employer's job posts (dashboard, job list). `import { JobPostCard } from "@/components/ui/job-post-card"`

```tsx
<JobPostCard title="…" status="active" onStatusChange={setStatus}
  applicants={25} hits={418} postedOn="May 13, 2021" newApplications={3}
  applicationsHref="/jobs/123/applications"
  menu={<><DropdownMenuItem>Edit post</DropdownMenuItem>
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem></>} />
```

- `status`: `active` (green) / `paused` (amber) / `archived` (gray). Pass `onStatusChange` to make the badge a dropdown.
- Several posts → `Carousel` (`opts={{ align: "start", slidesToScroll: "auto" }}`) or a grid. Delete lives in the ••• menu, confirmed with AlertDialog.

## Lists & tables

Pick the format by what people do with the items:

| Items | Format |
|---|---|
| Employer's job posts | `JobPostCard` grid: `grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3` in an `@container`. Above it, a compact (`data-density="compact"`) row with `SearchField size="compact"` + a sort `Select`. **No status tabs** — status is on each card. |
| People and records people act on (Pinned workers compact view, Hired workers, applicants, team) | `DataList` (`@/components/ui/data-list`) |
| Figures people compare down a column (timesheets, billing, invoices) | `Table` (`@/components/ui/table`), `numeric` on money/hours |

```tsx
<DataList aria-label="Pinned workers"
  columns="minmax(0,1.5fr) minmax(0,1fr) minmax(0,8.5rem) 5.5rem 11rem">
  <DataListHeader>
    <DataListHead>Worker</DataListHead> … <DataListHead />
  </DataListHeader>
  <DataListRow>
    <DataListCell mobile="main">
      <PersonCell name="Maria Santos" title="Graphics Designer" href="/workers/1"
        badge={<IdScoreBadge score={72} />} mobileMeta="Full-time · $6.25/hr · Yesterday" />
    </DataListCell>
    <DataListCell label="Looking for" mobile="hidden">…</DataListCell>
    <DataListCell mobile="aside" align="end" className="flex gap-2">…pin · View profile</DataListCell>
  </DataListRow>
</DataList>
```

- `columns` is the wide-layout `grid-template-columns`, shared by header and rows. Use fixed or `fr` widths, **never `auto`** (rows would stop lining up).
- From 48rem of its own width cells sit in columns; below that each row stacks. Per cell `mobile`: `main` (top-left), `aside` (top-right, e.g. pin icon), `full` (own line, default), `half` (two per line, e.g. Pay + Hours), `hidden`.
- `labels="header"` (default): column labels in `DataListHeader` (uppercase caption on a #FAFAFA band); cell `label`s are screen-reader only on wide screens. `labels="inline"` (Hired workers): no header, each cell shows its small label above the value. Phones always show labels inline.
- `PersonCell`: avatar (48px, 40px stacked), name + `badge`, `title`, `meta`, `mobileMeta` (phones only). With `href` the whole row is the link; buttons in the row stay clickable.
- `IdScoreBadge` is the small green "72 ID" pill for rows; the full `IdProofBadge` is for cards and profiles.
- One text button per row at most (e.g. outline `size="sm"` "Pay with EasyPay", "View profile"); everything else in a ghost `icon-sm` ••• menu. Hide "View profile" on phones (`@max-3xl/list:hidden`) — the row link covers it.
- `ViewSwitch` (`@/components/ui/view-switch`): `<ViewSwitch value={view} onValueChange={setView} className="hidden md:inline-flex" />`, and render compact when `useIsMobile()`.

## App shell: Sidebar, list items, upgrade banner

- **Sidebar** (shadcn `Sidebar`): 40px rows, `isActive` for the current page, `SidebarMenuBadge` renders a red count pill, secondary links after `SidebarSeparator` or in a `Collapsible`, account switcher in `SidebarFooter`.
- **List rows** (shadcn `Item`): inbox, notifications, settings. `<Item asChild><a …>` for clickable rows; `ItemMedia` (Avatar) + `ItemContent` (`ItemTitle`, `ItemDescription`); `ItemSeparator` between rows.
- **UpgradeBanner** (`@/components/ui/upgrade-banner`): one per page max, CTA is `<Button variant="inverse">` (white with blue text — no green on the blue). It's a tinted surface — secondary text is light blue, never white-at-opacity.
- **Count badge**: `<Badge variant="count">3</Badge>` — solid red pill for unread counts (add `<span className="sr-only"> new</span>`).
- **Alert with action**: `<AlertAction><Button size="xs">View plans</Button></AlertAction>` — sits in its own column from `sm`, drops under the text on mobile. The button automatically takes the alert's color as a solid CTA (warning → amber, destructive → red, info → blue, success → green); don’t set a variant, except `ghost`/`link` for a quiet secondary action, or `highlight` for an upgrade CTA (it stays green). It styles any `Button` inside it, including one wrapped in a Radix trigger with `asChild` (e.g. `<DialogTrigger asChild><Button>…`); a disabled button fades.

## Inbox: top navigation, message rows, empty states

- **Top navigation** — `<SiteHeader audience="public" | "employer" | "jobseeker" />` (`@/components/ui/site-header`). Logged out: soft `secondary` "Post a job" + `highlight-subtle` "Find jobs", ghost Log in / Sign up. Every header shows the official logo (`logoSrc`, default `/assets/brand/onlinejobs-logo.svg` — the registry can’t ship images, so download https://oj-design-system.vercel.app/assets/brand/onlinejobs-logo.svg into your app’s `public/assets/brand/`). Employer: "Search for talent" (320px max, next to the logo), nav = Pricing (Pro only) · Messages (with count) — no "How it works", Education or Timeproof in the bar (Timeproof is in the Account menu), solid "Post a job", divider, text-only "Account ▾" (no avatar); `plan="pro"` (default) shows Pricing, `plan="premium"` hides it. The Account menu is built in: "Employer" + plan badge (Pro blue, Premium purple), then grouped line-icon links (help · hiring tools · billing & account) and Log out — edit the `account` groups in `site-header.tsx`, don't build a separate menu. Jobseeker: job search, How it works · Messages (with count — pass `messagesCount`, same as the employer), solid green `highlight` "Job board", outline "Payments" (text only); its Account menu is Dashboard · My Profile · My applications · Saved jobs · Account Settings · Support — call them "My applications" and "Saved jobs" everywhere (not "Job Applications" / "Bookmarked Jobs"). Pass `active` for the current link — it shows as primary semibold text with a 2px underline the width of the label (not the badge or padding) and no fill, so it never looks like a header button. Below 64rem the nav lives in a menu sheet, so `messagesCount > 0` puts a small red dot on the menu button and names it in the label ("Menu, 1 unread conversation" — the count is conversations, not messages); the sheet focuses its first link on open, not the search (no keyboard pop on phones). Apps with a collapsible `Sidebar` do the same on the mobile `SidebarTrigger` (red `size-2` dot, `ring-2 ring-background`, top-right, plus an `aria-label` with the count). Never build a one-off header.
- **MessageRow** (`@/components/ui/message-row`): one conversation. `unread` (tint + semibold + dot), `pinned`/`onPinnedChange`, `selected`/`onSelectedChange`, `badges` for application count and labels. Wrap rows in `role="list"`.
- **Apply points** (`@/components/ui/apply-points-badge`): `<ApplyPointsBadge points={n} />` next to an applicant's name. Apply points are what workers spend to apply for a job post — more points = higher intent. The badge shows "n AP" and explains the term in a tooltip on hover/focus; don't use "AP" anywhere without it.
- **Conversation thread**: shadcn `MessageScrollerProvider` > `MessageScroller` > `MessageScrollerViewport` > `MessageScrollerContent` > `MessageScrollerItem` (`scrollAnchor` on your own messages) > `Message` (`MessageAvatar className="self-start"`, `MessageContent`, `MessageHeader`). Email-style: no bubbles, body in `max-w-prose whitespace-pre-line`. Add `<MessageScrollerButton />` for jump-to-latest.
- **MessageComposer** (`@/components/ui/message-composer`): `<MessageComposer onSend={(text) => …} placeholder="Reply to Jaimie…" />`. Toolbar inserts Markdown at the cursor; Undo/Redo use the native stack; Ctrl/⌘+Enter sends; Send is disabled while empty.
- **Rating** (`@/components/ui/rating`): `<Rating value={v} onValueChange={setV} label="Your rating" />`; `size="sm"` in filters; `readOnly` to display. Always pass a `label`.
- **Select all**: `<Checkbox checked={all ? true : some ? "indeterminate" : false} />`; when anything is selected, swap the title for "N selected" + ghost `size="xs"` bulk actions (Archive, Mark as read, Label).
- **Empty state** (shadcn `Empty`): `EmptyMedia variant="icon"` + `EmptyTitle` + one-sentence `EmptyDescription` + optional action. Use for empty folders, lists, search.

## Jobseeker: job search & job post

- **JobListingCard** (`@/components/ui/job-listing-card`): one job in results. `title`, `href`, `employer`, `type`, `salary`, `posted`, `excerpt`, `skills` (max 4 shown), `isNew` (blue "New" pill — the only pill by the title), `saved` + `onSavedChange`, optional `onOpen` for client routing. `posted` is the absolute timestamp `YYYY-MM-DD HH:mm:ss` and the card adds "Posted on" — never a relative time ("3 hours ago"); there is no hours-per-day field. 24px padding, rows on an even 8px gap. Under a 28rem card width the employer and "Posted on" date stack on two lines (no "·" separator). Stack with `flex flex-col gap-4`.
- **JobTypeBadge** (`@/components/ui/job-type-badge`): `<JobTypeBadge type="Full-time" | "Part-time" | "Gig" />` — blue / green / amber soft pill (no border, so it never reads as a status). JobListingCard renders it from `type`; use it wherever employment type appears. Don't color types with status badges.
- **ApplyPointsSelect** (`@/components/ui/apply-points-select`): `<ApplyPointsSelect value={n} onValueChange={setN} balance={12} />` inside the Apply dialog. Tiles above the balance are disabled; it previews the remaining balance. Pair with a required cover letter `Textarea` (min length + `FieldError`).
- **DetailList** (`@/components/ui/detail-list`): `<DetailList><DetailItem icon={ClockIcon} label="Hours">8 hrs/day</DetailItem></DetailList>` for any icon + label + value facts; `layout="grid"` for two columns.
- **Pagination** (shadcn): 40px page buttons, current page outlined. Real `href`s; for client-side paging `preventDefault` and set state.
- Search pages: filters in a compact (`data-density="compact"`) sidebar card, a `Sheet` below 56rem; removable filter chips + "Clear all"; `Empty` with a "Clear all filters" action when nothing matches. Pass `showSearch={false}` to `SiteHeader` on pages with their own search.
- Job post: one solid "Apply now"; Save is an outline toggle; always show the "Never pay to get a job" warning `Alert` in the sidebar.

## Modals

Overlay is black 50% (built in). 12px radius, 24px padding, md (48px) buttons.

- **Confirmation** → `AlertDialog`. Destructive confirm: `<AlertDialogAction variant="destructive">Delete</AlertDialogAction>` + `<AlertDialogCancel>`; optional `<AlertDialogMedia className="bg-destructive-subtle text-destructive">` icon. `size="sm"` for short, centered confirmations.
- **Forms / content** → `Dialog` with `DialogHeader/Title/Description`, body, `DialogFooter`.
- Every modal needs a Title. Button labels name the action (“Delete”, “Log out”), never “OK”/“Yes”.

## Feedback

- `Alert` variants: `info` `success` `warning` `destructive` — always an icon first child.
- `Badge` variants: `default` `secondary` `highlight` `success` `warning` `destructive` `info` `outline` `neutral` `premium` (Premium plan only, purple) `tag` (soft purple category tag — skills, job categories, custom labels).
- Toasts: `toast.success/error/warning/info()` from `sonner` for confirmations of a just-taken action. Add at most one `action` (e.g. `{ label: "Undo", onClick }`) and an optional `cancel`; `<Toaster />` styles them as a small ghost button (32px, 8px radius, semibold) in the toast's own tone — blue on a neutral toast, green/red/amber/blue on success/error/warning/info, tinted on hover. Never Sonner's black pill, and don't restyle it per call.
- `Skeleton` for loading placeholders, `Spinner` for inline loading, `Progress` for completion.
- **Tabs** (shadcn `Tabs`): `<TabsList>` (pill on a tinted track), `<TabsList variant="outline">` (same pill on a faint primary tint with a hairline; the selected label is foreground-colored instead of primary) or `<TabsList variant="line">` (underline). Use `outline` whenever the tabs sit on a blue-50 surface (`bg-secondary`, e.g. the dashboard page background) — the default track is that same blue-50 and disappears there; keep `default` on white. A count goes inside the trigger as `<span className="font-normal text-muted-foreground">25</span>`. The active indicator slides to the selected tab on its own (400ms `ease-spring` — a small overshoot, then it settles; off under reduced motion) — don't add active backgrounds or underlines to `TabsTrigger`.

## Do / Don't

- ✅ Semantic tokens only (`bg-primary`, `text-muted-foreground`). ❌ `bg-[#003399]`, `text-gray-500`.
- ✅ One blue primary button per view. ❌ Two blue CTAs side by side — make one `secondary`/`outline`.
- ✅ `size="lg"` only for section-level CTAs. ❌ `lg` inside cards/modals.
- ✅ Add a variant to the component for new styles. ❌ Override component colors via `className`.
- ✅ `Separator` / `border-border` for dividers. ❌ `<hr>` or custom border colors.
- ✅ `gap-*` for spacing. ❌ `space-x-*` / `space-y-*`.

Living reference with every state rendered: the docs site (this repo, `npm run dev`).
