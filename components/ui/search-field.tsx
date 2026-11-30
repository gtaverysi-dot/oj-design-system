"use client"

import * as React from "react"
import { SearchIcon, XIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

/**
 * SearchField — one search box for the whole product: worker search, job
 * search, "Search your posts", inbox, filter lists, the docs.
 *
 * Built on InputGroup, so it has the same surface and states as every text
 * field (hover, focus, disabled, white fill on tinted surfaces).
 *
 * - Magnifier on the left; a clear (×) button on the right once there is text.
 * - Escape clears; Enter calls `onSearch(value)`.
 * - `size="compact"` → 40px (toolbars, filter bars, headers). Default 48px.
 * - `loading` swaps the magnifier for a spinner while results load.
 * - Controlled (`value` + `onValueChange`) or uncontrolled (`defaultValue`).
 */
type SearchFieldProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "size" | "type"
> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSearch?: (value: string) => void
  size?: "default" | "compact"
  loading?: boolean
  /** Classes for the outer field (width etc.). */
  className?: string
}

function SearchField({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSearch,
  size = "default",
  loading = false,
  placeholder = "Search",
  className,
  disabled,
  onKeyDown,
  "aria-label": ariaLabel,
  ...props
}: SearchFieldProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const controlled = valueProp !== undefined
  const value = controlled ? valueProp : inner
  const inputRef = React.useRef<HTMLInputElement>(null)

  const setValue = (v: string) => {
    if (!controlled) setInner(v)
    onValueChange?.(v)
  }

  return (
    <InputGroup
      role="search"
      data-slot="search-field"
      data-density={size === "compact" ? "compact" : undefined}
      className={className}
    >
      <InputGroupAddon>
        {loading ? <Spinner className="size-5" /> : <SearchIcon />}
      </InputGroupAddon>
      <InputGroupInput
        ref={inputRef}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        disabled={disabled}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e)
          if (e.defaultPrevented) return
          if (e.key === "Enter") onSearch?.(value)
          if (e.key === "Escape" && value) {
            e.preventDefault()
            setValue("")
          }
        }}
        className="[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
        {...props}
      />
      {value && !disabled ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear search"
            onClick={() => {
              setValue("")
              inputRef.current?.focus()
            }}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  )
}

export { SearchField, type SearchFieldProps }
