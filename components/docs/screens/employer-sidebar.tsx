"use client"

import * as React from "react"
import {
  BriefcaseIcon,
  ChevronDownIcon,
  ChevronsUpDownIcon,
  CircleDollarSignIcon,
  CircleHelpIcon,
  ClockIcon,
  InboxIcon,
  InfoIcon,
  PinIcon,
  SearchIcon,
  TrophyIcon,
  UserCheckIcon,
  WalletIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { OjLogo } from "@/components/ui/site-header"

const primaryNav = [
  { label: "Inbox", icon: InboxIcon, count: true },
  { label: "Job posts", icon: BriefcaseIcon },
  { label: "Find talent", icon: SearchIcon },
  { label: "Pinned workers", icon: PinIcon },
  { label: "Hired workers", icon: UserCheckIcon },
  { label: "Easypay", icon: WalletIcon },
  { label: "Timeproof", icon: ClockIcon },
]

const helpNav = [
  { label: "Pricing", icon: CircleDollarSignIcon },
  { label: "Real results", icon: TrophyIcon },
  { label: "Need help hiring?", icon: InfoIcon },
]

/**
 * Employer app navigation. Must be rendered inside <SidebarProvider>.
 * In the app, use the default collapsible ("offcanvas") so it becomes a
 * sheet on mobile; the docs render it static with collapsible="none".
 */
const planBadge = {
  free: { label: "Free", variant: "highlight" },
  pro: { label: "Pro", variant: "default" },
  premium: { label: "Premium", variant: "highlight" },
} as const

export function EmployerSidebar({
  active,
  plan = "free",
  inboxCount = 3,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  active?: string
  /** Unread messages on the Inbox item; 0 hides the badge. */
  inboxCount?: number
  /** Account plan shown in the footer switcher. */
  plan?: keyof typeof planBadge
}) {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="px-4 pt-6 pb-4">
        <a href="#employer-dashboard" aria-label="OnlineJobs.ph home">
          <OjLogo />
        </a>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {primaryNav.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild isActive={active === item.label}>
                    <a href="#employer-dashboard">
                      <item.icon />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                  {item.count && inboxCount > 0 ? (
                    <SidebarMenuBadge>
                      {inboxCount}
                      <span className="sr-only"> unread</span>
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible asChild className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <CircleHelpIcon />
                      <span>How it works</span>
                      <ChevronDownIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {["For employers", "Hiring guide", "Learn to Outsource"].map((label) => (
                        <SidebarMenuSubItem key={label}>
                          <SidebarMenuSubButton href="#employer-dashboard">
                            <span>{label}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
              {helpNav.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild isActive={active === item.label}>
                    <a href="#employer-dashboard">
                      <item.icon />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" variant="outline">
                  <span className="flex flex-1 items-center gap-2">
                    <span className="font-semibold">Employer</span>
                    <Badge variant={planBadge[plan].variant}>{planBadge[plan].label}</Badge>
                  </span>
                  <ChevronsUpDownIcon />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-(--radix-dropdown-menu-trigger-width)">
                <DropdownMenuGroup>
                  <DropdownMenuItem>Switch to worker account</DropdownMenuItem>
                  <DropdownMenuItem>Account settings</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>Log out</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
