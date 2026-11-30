"use client"

import * as React from "react"

import { WorkerProfileCard } from "@/components/ui/worker-profile-card"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"

const worker = {
  name: "Maria Santos",
  title: "Graphics Designer / Virtual Assistant",
  idProofScore: 93,
  lookingFor: (
    <>
      Full-time work (8 hours/day)
      <br />
      at $6.25/hr ($1,100/mo)
    </>
  ),
  education: "Bachelors Degree",
  lastActive: "Yesterday",
  description:
    "I’m working as a full-time freelance designer, I'm a passionate Website and Mobile App UI/UX Designer. Specialized in creating good quality User Interface (UI), for startup projects and growing product teams across e-commerce and SaaS.",
  skills: [
    { name: "Office & Admin Virtual Assistant", experience: "5+ years" },
    { name: "Graphic Design", experience: "< 6 months" },
  ],
  profileHref: "#worker-profile-card",
}

export function WorkerProfileCardSection() {
  const [pinned, setPinned] = React.useState(false)

  return (
    <DocSection
      id="worker-profile-card"
      eyebrow="Components"
      title="Worker profile card"
      description="One result in the worker profile search flow. White header with name, title, and actions, split from the details by a thin line; ID Proof score under the avatar; key details, a 2-line description, and top skills."
    >
      <Example
        title="Free account — name hidden"
        description="nameHidden blurs the name and adds an upgrade tooltip. The Pin button is a toggle (aria-pressed)."
        className="block bg-secondary"
        code={`<WorkerProfileCard
  name="Maria Santos"
  nameHidden
  title="Graphics Designer / Virtual Assistant"
  avatarSrc={worker.photoUrl}
  idProofScore={93}
  lookingFor="Full-time work (8 hours/day) at $6.25/hr ($1,100/mo)"
  education="Bachelors Degree"
  lastActive="Yesterday"
  description={worker.bio}
  skills={[{ name: "Graphic Design", experience: "< 6 months" }]}
  profileHref={\`/workers/\${worker.id}\`}
  pinned={pinned}
  onPinnedChange={setPinned}
/>`}
      >
        <WorkerProfileCard
          {...worker}
          nameHidden
          pinned={pinned}
          onPinnedChange={setPinned}
        />
      </Example>

      <Example title="Upgraded account — name visible" className="block bg-secondary">
        <WorkerProfileCard {...worker} idProofScore={72} />
      </Example>

      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Stack results with <code>flex flex-col gap-4</code>; each card is
          self-contained.
        </Rule>
        <Rule kind="dont">
          Send the real name when <code>nameHidden</code> — the blur is
          visual only and the text stays in the page source. Pass a
          placeholder from the server instead.
        </Rule>
      </ul>
    </DocSection>
  )
}
