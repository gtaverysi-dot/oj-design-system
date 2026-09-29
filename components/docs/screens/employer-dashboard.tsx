"use client"

import * as React from "react"
import {
  BookOpenIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LockIcon,
  PlusIcon,
  SearchIcon,
  TriangleAlertIcon,
} from "lucide-react"

import {
  Alert,
  AlertAction,
  AlertDescription,
} from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import {
  JobPostCard,
  type JobPostStatus,
} from "@/components/ui/job-post-card"
import { SidebarProvider } from "@/components/ui/sidebar"
import { UpgradeBanner } from "@/components/ui/upgrade-banner"
import { EmployerSidebar } from "@/components/docs/screens/employer-sidebar"

/* -------------------------------------------------------------------------- */
/* Sample data                                                                */
/* -------------------------------------------------------------------------- */

const initialPosts: {
  id: string
  title: string
  status: JobPostStatus
  applicants: number
  hits: number
  postedOn: string
  newApplications: number
}[] = [
  { id: "p1", title: "Seeking a Frontend Developer for a React Application", status: "active", applicants: 25, hits: 418, postedOn: "May 13, 2021", newApplications: 3 },
  { id: "p2", title: "Social Media Manager for an E-commerce Brand", status: "active", applicants: 41, hits: 902, postedOn: "May 10, 2021", newApplications: 0 },
  { id: "p3", title: "Full-time Virtual Assistant (US Hours)", status: "paused", applicants: 12, hits: 230, postedOn: "May 2, 2021", newApplications: 0 },
  { id: "p4", title: "Graphic Designer for Product Packaging", status: "active", applicants: 8, hits: 157, postedOn: "Apr 28, 2021", newApplications: 1 },
  { id: "p5", title: "Customer Support Specialist — Live Chat", status: "archived", applicants: 63, hits: 1204, postedOn: "Apr 11, 2021", newApplications: 0 },
]

const messages = [
  { name: "Juan Dela Cruz", preview: "Excited to collaborate with everyone! I have been waiting for this opportunity for a long time." },
  { name: "Lia Reyes", preview: "Looking forward to contributing!" },
  { name: "Carlos Garcia", preview: "Happy to join the project!" },
  { name: "Ana Torres", preview: "Eager to bring my skills to the team!" },
  { name: "Rafael Mendoza", preview: "Thrilled to work together!" },
]

const courses = [
  {
    tag: "Hiring",
    title: "One VA Away Fast Hiring Method",
    points: ["Spend less time hiring", "Make fewer mistakes", "Great hires every time"],
  },
  {
    tag: "Compliance",
    title: "Hiring Contracts and Documents",
    points: ["Contracts", "Policies and procedures", "Philippine employment norms", "Working forms"],
  },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
}

/* -------------------------------------------------------------------------- */
/* Sections                                                                   */
/* -------------------------------------------------------------------------- */

function JobPostsSection() {
  const [posts, setPosts] = React.useState(initialPosts)
  const [api, setApi] = React.useState<CarouselApi>()
  const [page, setPage] = React.useState(0)
  const [pages, setPages] = React.useState(0)
  const [visible, setVisible] = React.useState(0)

  React.useEffect(() => {
    if (!api) return
    const sync = () => {
      setPage(api.selectedScrollSnap())
      setPages(api.scrollSnapList().length)
      setVisible(api.slidesInView().length)
    }
    sync()
    api.on("select", sync).on("reInit", sync).on("slidesInView", sync)
    return () => {
      api.off("select", sync).off("reInit", sync).off("slidesInView", sync)
    }
  }, [api])

  return (
    <Card>
      <CardContent>
        <Alert variant="warning">
          <TriangleAlertIcon />
          <AlertDescription>
            You&rsquo;ve reached the 3 job post limit.{" "}
            <strong className="font-semibold text-foreground">
              Upgrade your account to post more.
            </strong>
          </AlertDescription>
          <AlertAction>
            <Button variant="outline" size="xs">
              View plans
            </Button>
          </AlertAction>
        </Alert>
      </CardContent>

      <CardHeader>
        <CardTitle>Your job posts</CardTitle>
        <CardAction>
          <Button>
            <PlusIcon data-icon="inline-start" />
            Post a job
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="@container">
        <Carousel
          setApi={setApi}
          opts={{ align: "start", slidesToScroll: "auto", inViewThreshold: 0.75 }}
        >
          <CarouselContent>
            {posts.map((post) => (
              <CarouselItem key={post.id} className="basis-full @lg:basis-1/2 @4xl:basis-1/3">
                <JobPostCard
                  {...post}
                  applicationsHref="#employer-dashboard"
                  onStatusChange={(status) =>
                    setPosts((ps) => ps.map((p) => (p.id === post.id ? { ...p, status } : p)))
                  }
                  menu={
                    <>
                      <DropdownMenuItem>Edit post</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
                    </>
                  }
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </CardContent>

      <CardFooter className="flex-wrap justify-between">
        <p className="type-body-sm text-muted-foreground" aria-live="polite">
          Showing {visible} of {posts.length} posts
        </p>
        {pages > 1 && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to page ${i + 1}`}
                  aria-current={i === page ? "true" : undefined}
                  onClick={() => api?.scrollTo(i)}
                  className="h-2 w-2 rounded-full bg-blue-200 transition-[width,background-color] duration-200 ease-out aria-[current=true]:w-6 aria-[current=true]:bg-primary"
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon-xs"
              aria-label="Previous posts"
              disabled={page === 0}
              onClick={() => api?.scrollPrev()}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              variant="outline"
              size="icon-xs"
              aria-label="Next posts"
              disabled={page === pages - 1}
              onClick={() => api?.scrollNext()}
            >
              <ChevronRightIcon />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

function InboxSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Inbox</CardTitle>
        <CardDescription>{messages.length} unread messages</CardDescription>
        <CardAction>
          <Button variant="secondary" asChild>
            <a href="#employer-dashboard">Go to inbox</a>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ItemGroup className="gap-0">
          {messages.map((m, i) => (
            <React.Fragment key={m.name}>
              {i > 0 && <ItemSeparator className="my-1" />}
              <Item asChild className="-mx-4 w-auto">
                <a href="#employer-dashboard">
                  <ItemMedia>
                    <Avatar className="size-10">
                      <AvatarFallback className="bg-blue-100 type-label font-semibold text-primary">
                        {initials(m.name)}
                      </AvatarFallback>
                    </Avatar>
                  </ItemMedia>
                  <ItemContent className="gap-0.5">
                    <ItemTitle>{m.name}</ItemTitle>
                    <ItemDescription className="line-clamp-1">{m.preview}</ItemDescription>
                  </ItemContent>
                </a>
              </Item>
            </React.Fragment>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
}

function StaffIllustration() {
  return (
    <div className="flex pb-8">
      {["MS", "JR", "AD", "CG", "LR"].map((who, i) => (
        <Avatar
          key={who}
          className="-ml-3 size-16 ring-4 ring-primary first:ml-0"
          style={{ transform: `translateY(${i % 2 ? -12 : 0}px)` }}
        >
          <AvatarFallback className="bg-blue-100 type-h6 text-primary">{who}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  )
}

function EducationSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-3">
          Education
          <Badge variant="success">
            <LockIcon data-icon="inline-start" />
            Premium access
          </Badge>
        </CardTitle>
        <CardAction>
          <Button variant="outline">Upgrade to access</Button>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        {courses.map((c) => (
          <Card key={c.title} size="sm">
            <CardHeader className="gap-2">
              <Badge variant="secondary">{c.tag}</Badge>
              <CardTitle>{c.title}</CardTitle>
              <CardAction>
                <LockIcon aria-label="Premium only" className="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent>
              <ul className="flex list-disc flex-col gap-1 pl-5 type-body-sm text-muted-foreground">
                {c.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
        <Card size="sm" className="md:col-span-2">
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
              <BookOpenIcon className="size-8" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="type-h6">Done-for-you SOP training library</h3>
              <p className="max-w-prose type-body-sm text-muted-foreground">
                Dozens of tailor-made training courses for VAs, to make them more
                productive in your business.
              </p>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  )
}

/* -------------------------------------------------------------------------- */
/* Screen                                                                     */
/* -------------------------------------------------------------------------- */

export function EmployerDashboardScreen() {
  return (
    <SidebarProvider className="min-h-0 overflow-hidden rounded-xl border bg-background">
      <EmployerSidebar collapsible="none" className="hidden border-r lg:flex" />

      <div
        data-surface="tinted"
        className="flex min-w-0 flex-1 flex-col gap-8 bg-secondary p-4 md:p-8"
      >
        <header className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <h2 className="type-h3">Welcome, John!</h2>
          <InputGroup className="max-w-sm flex-1 basis-64">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Search talent"
              placeholder="What role are you looking to hire?"
            />
          </InputGroup>
          <p className="ml-auto type-caption text-muted-foreground">
            PH time · Wed, 4:35 PM
          </p>
        </header>

        <JobPostsSection />
        <InboxSection />

        <UpgradeBanner
          title="Upgrade to hire staff"
          illustration={<StaffIllustration />}
          action={<Button variant="highlight">Upgrade my account</Button>}
        >
          <p>
            <strong>Note:</strong> You can&rsquo;t hire from a free account — it
            lets you gauge whether the talent exists. Messaging, interviewing,
            and hiring need an upgraded account.{" "}
            <a href="#employer-dashboard">This protects you from scams.</a>
          </p>
        </UpgradeBanner>

        <EducationSection />

        <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
          <h3 className="type-h4">Still have questions?</h3>
          <Button variant="outline">View our FAQs</Button>
        </div>
      </div>
    </SidebarProvider>
  )
}
