"use client"

import * as React from "react"
import { EyeIcon, EyeOffIcon, Trash2Icon, LogOutIcon } from "lucide-react"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Textarea } from "@/components/ui/textarea"

export function PasswordField() {
  const [visible, setVisible] = React.useState(false)
  return (
    <Field>
      <FieldLabel htmlFor="demo-password" required>
        Password
      </FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="demo-password"
          type={visible ? "text" : "password"}
          placeholder="At least 8 characters"
          required
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible((v) => !v)}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
}

export function ConfirmDeleteDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">
          <Trash2Icon data-icon="inline-start" />
          Delete job post
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive-subtle text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete this job post?</AlertDialogTitle>
          <AlertDialogDescription>
            “Senior Graphic Designer” and its 24 applications will be
            permanently removed. This can’t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => toast.success("Job post deleted")}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export function ConfirmSmallDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="secondary">
          <LogOutIcon data-icon="inline-start" />
          Log out
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <LogOutIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Log out?</AlertDialogTitle>
          <AlertDialogDescription>
            You’ll need to sign in again to message applicants.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Stay</AlertDialogCancel>
          <AlertDialogAction>Log out</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export function FormDialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Invite to interview</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite to interview</DialogTitle>
          <DialogDescription>
            Maria will get an email and an inbox message.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="invite-date" required>
              Date & time
            </FieldLabel>
            <Input id="invite-date" type="datetime-local" required />
          </Field>
          <Field>
            <FieldLabel htmlFor="invite-note" optional>
              Message
            </FieldLabel>
            <Textarea
              id="invite-note"
              placeholder="Hi Maria, we’d love to chat about…"
            />
          </Field>
        </FieldGroup>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={() => toast.success("Invitation sent to Maria")}>
              Send invite
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function ToastDemo() {
  return (
    <>
      <Button
        variant="outline"
        className="border-success-border bg-success-subtle text-success hover:bg-success-border"
        size="sm"
        onClick={() =>
          toast.success("Application sent", {
            description: "The employer will see it right away.",
            action: { label: "View", onClick: () => {} },
          })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        className="border-destructive-border bg-destructive-subtle text-destructive hover:bg-destructive-border"
        size="sm"
        onClick={() =>
          toast.error("Payment failed", {
            description: "Check your card details and try again.",
            action: { label: "Try again", onClick: () => {} },
          })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        className="border-warning-border bg-warning-subtle text-warning hover:bg-warning-border"
        size="sm"
        onClick={() =>
          toast.warning("Your job post expires in 3 days", {
            action: { label: "Renew", onClick: () => {} },
          })
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        className="border-info-border bg-info-subtle text-info hover:bg-info-border"
        size="sm"
        onClick={() => toast.info("New applicants since your last visit: 12", {
            action: { label: "Review", onClick: () => {} },
          })}
      >
        Info
      </Button>
      <Button
        variant="outline"
        className="border-border text-foreground hover:bg-muted"
        size="sm"
        onClick={() =>
          toast("Job post archived", {
            action: { label: "Undo", onClick: () => toast("Job post restored") },
            cancel: { label: "Dismiss", onClick: () => {} },
          })
        }
      >
        Neutral
      </Button>
    </>
  )
}
