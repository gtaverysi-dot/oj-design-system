// Display data for the docs site. Values mirror app/globals.css — if you
// change a token there, update it here too.

export type Swatch = { name: string; hex: string; note?: string }

export const palettes: { name: string; token: string; swatches: Swatch[] }[] = [
  {
    name: "Brand blue",
    token: "blue",
    swatches: [
      { name: "50", hex: "#F2F6FD", note: "Backgrounds, secondary button" },
      { name: "100", hex: "#E6EDF8", note: "Hover surface" },
      { name: "200", hex: "#C7D5EF" },
      { name: "300", hex: "#96AFE0" },
      { name: "400", hex: "#5B80CC" },
      { name: "500", hex: "#2A5BB8" },
      { name: "600", hex: "#0D45A8", note: "Info" },
      { name: "700", hex: "#003399", note: "Primary" },
      { name: "800", hex: "#00297A", note: "Primary hover" },
      { name: "900", hex: "#002060", note: "Primary pressed" },
      { name: "950", hex: "#00143D" },
    ],
  },
  {
    name: "Accent green",
    token: "green",
    swatches: [
      { name: "50", hex: "#F7FAF5", note: "Accent background" },
      { name: "100", hex: "#E5F3DF" },
      { name: "200", hex: "#C9E6BD", note: "Success border" },
      { name: "300", hex: "#A2D48F" },
      { name: "400", hex: "#7CC263" },
      { name: "500", hex: "#5BB346" },
      { name: "600", hex: "#4A9A35", note: "Accent (highlight)" },
      { name: "700", hex: "#397D29", note: "Accent hover · Success text" },
      { name: "800", hex: "#2C6120", note: "Accent pressed" },
      { name: "900", hex: "#1F4417" },
    ],
  },
  {
    name: "Gray",
    token: "gray",
    swatches: [
      { name: "50", hex: "#FAFAFA" },
      { name: "100", hex: "#F7F7F7", note: "Text field fill" },
      { name: "200", hex: "#EEEEEE", note: "Dividers" },
      { name: "300", hex: "#E0E0E0" },
      { name: "400", hex: "#C2C2C2" },
      { name: "500", hex: "#8F8F8F", note: "Placeholder" },
      { name: "600", hex: "#6B6B6B", note: "Secondary text" },
      { name: "700", hex: "#4D4D4D" },
      { name: "800", hex: "#333333" },
      { name: "900", hex: "#1A1A1A", note: "Primary text" },
    ],
  },
]

/** Expressive palette: warmth and data, never UI controls or status. */
export const expressivePalettes: {
  name: string
  token: string
  role: string
  brand: string
  swatches: Swatch[]
}[] = [
  {
    name: "Expressive yellow",
    token: "yellow",
    role: "Small accents inside illustrations and warm marketing backgrounds. Dark text only.",
    brand: "300",
    swatches: [
      { name: "50", hex: "#FFFBF2", note: "Warm marketing background" },
      { name: "100", hex: "#FFF4DE" },
      { name: "200", hex: "#FFE6B8" },
      { name: "300", hex: "#FFD183", note: "Brand swatch · illustration accent" },
      { name: "400", hex: "#F7BA57" },
      { name: "500", hex: "#E89E2E" },
      { name: "600", hex: "#C77F17" },
      { name: "700", hex: "#9E6311" },
      { name: "800", hex: "#75490F" },
      { name: "900", hex: "#4F310B" },
    ],
  },
  {
    name: "Expressive purple",
    token: "purple",
    role: "Charts, category tags and the Premium plan. Never buttons, links or status.",
    brand: "600",
    swatches: [
      { name: "50", hex: "#F7F3FD", note: "Premium subtle · tag background" },
      { name: "100", hex: "#EEE5FB" },
      { name: "200", hex: "#DCCAF6", note: "Premium border · tag border" },
      { name: "300", hex: "#BE9DEE", note: "Chart 4" },
      { name: "400", hex: "#9A6BE2" },
      { name: "500", hex: "#7A3FD3" },
      { name: "600", hex: "#5819BC", note: "Brand swatch · Premium · Chart 2" },
      { name: "700", hex: "#48149B", note: "Premium subtle text · tag text" },
      { name: "800", hex: "#37107A" },
      { name: "900", hex: "#260B55" },
    ],
  },
]

/** Chart series, in order. */
export const chartTokens = [
  { token: "--chart-1", hex: "#003399", name: "Brand blue" },
  { token: "--chart-2", hex: "#5819BC", name: "Purple" },
  { token: "--chart-3", hex: "#96AFE0", name: "Light blue" },
  { token: "--chart-4", hex: "#BE9DEE", name: "Light purple" },
  { token: "--chart-5", hex: "#8F8F8F", name: "Gray" },
]

export type SemanticToken = {
  token: string
  className: string
  hex: string
  usage: string
}

export const semanticGroups: { name: string; tokens: SemanticToken[] }[] = [
  {
    name: "Brand & actions",
    tokens: [
      { token: "--primary", className: "bg-primary", hex: "#003399", usage: "Primary buttons, links, active states, focus" },
      { token: "--primary-hover", className: "bg-primary-hover", hex: "#00297A", usage: "Primary hover" },
      { token: "--secondary", className: "bg-secondary", hex: "#F2F6FD", usage: "Secondary buttons, tinted sections & cards" },
      { token: "--secondary-foreground", className: "text-secondary-foreground", hex: "#003399", usage: "Text on secondary" },
      { token: "--highlight", className: "bg-highlight", hex: "#4A9A35", usage: "Accent: promos, upgrades, featured tags. White text — 3.5:1 contrast, AA Large only" },
      { token: "--highlight-subtle", className: "bg-highlight-subtle", hex: "#F7FAF5", usage: "Accent-tinted backgrounds" },
    ],
  },
  {
    name: "Premium (expressive purple)",
    tokens: [
      { token: "--premium", className: "bg-premium", hex: "#5819BC", usage: "Premium plan badge and Premium highlights only. White text 9.2:1" },
      { token: "--premium-subtle", className: "bg-premium-subtle", hex: "#F7F3FD", usage: "Premium-tinted backgrounds (e.g. the Premium plan card)" },
      { token: "--premium-subtle-foreground", className: "text-premium-subtle-foreground", hex: "#48149B", usage: "Text on premium-subtle" },
      { token: "--premium-border", className: "border-premium-border", hex: "#DCCAF6", usage: "Premium card / badge border" },
    ],
  },
  {
    name: "Surfaces & text",
    tokens: [
      { token: "--background", className: "bg-background", hex: "#FFFFFF", usage: "Page background" },
      { token: "--foreground", className: "text-foreground", hex: "#1A1A1A", usage: "Headings & body text" },
      { token: "--muted-foreground", className: "text-muted-foreground", hex: "#6B6B6B", usage: "Descriptions, captions, helper text" },
      { token: "--muted-foreground-tinted", className: "text-muted-foreground (on data-surface=\"tinted\")", hex: "#525F7A", usage: "Muted text on blue-50 surfaces — applied automatically" },
      { token: "--muted", className: "bg-muted", hex: "#F7F7F7", usage: "Neutral fills, skeletons" },
      { token: "--border", className: "border-border", hex: "#EEEEEE", usage: "Dividers, card borders" },
      { token: "--overlay", className: "bg-overlay", hex: "#000000 @ 50%", usage: "Modal backdrop" },
    ],
  },
  {
    name: "Text fields",
    tokens: [
      { token: "--field", className: "bg-field", hex: "#F7F7F7", usage: "Field fill" },
      { token: "--field-border", className: "border-field-border", hex: "#000000 @ 5%", usage: "Field border" },
      { token: "--field-border-hover", className: "border-field-border-hover", hex: "#000000 @ 16%", usage: "Field border on hover" },
      { token: "--field-disabled", className: "bg-field-disabled", hex: "#EEEEEE", usage: "Disabled field fill" },
      { token: "--field-placeholder", className: "text-field-placeholder", hex: "#8F8F8F", usage: "Placeholder text" },
    ],
  },
]

export const statusTokens = [
  { name: "Success", key: "success", solid: "#397D29", subtle: "#F7FAF5", border: "#C9E6BD", usage: "Hired, verified, saved, payment sent" },
  { name: "Warning", key: "warning", solid: "#B54708", subtle: "#FFFAEB", border: "#FEDF89", usage: "Pending review, expiring soon, incomplete profile" },
  { name: "Destructive", key: "destructive", solid: "#D92D20", subtle: "#FEF3F2", border: "#FECDCA", usage: "Errors, delete, reject, cancel subscription" },
  { name: "Info", key: "info", solid: "#0D45A8", subtle: "#F2F6FD", border: "#C7D5EF", usage: "Tips, neutral system notices" },
] as const

export const typeScale = [
  { className: "type-display", label: "Display", spec: "56/64 · -2% (40/48 mobile)", font: "Figtree SemiBold", sample: "Hire the best Filipino talent" },
  { className: "type-h1", label: "Heading 1", spec: "40/48 · -2% (32/40 mobile)", font: "Figtree SemiBold", sample: "Find your next virtual assistant" },
  { className: "type-h2", label: "Heading 2", spec: "32/40 · -1% (28/36 mobile)", font: "Figtree SemiBold", sample: "Featured job posts" },
  { className: "type-h3", label: "Heading 3", spec: "24/32 · -1%", font: "Figtree SemiBold", sample: "Senior Graphic Designer" },
  { className: "type-h4", label: "Heading 4", spec: "20/28", font: "Figtree SemiBold", sample: "Card & modal titles" },
  { className: "type-h5", label: "Heading 5", spec: "18/24", font: "Figtree SemiBold", sample: "Sub-section title" },
  { className: "type-h6", label: "Heading 6", spec: "16/24", font: "Figtree SemiBold", sample: "Small group title" },
  { className: "type-body-lg", label: "Body large", spec: "18/28", font: "Figtree Regular", sample: "Lead paragraphs and hero descriptions." },
  { className: "type-body", label: "Body", spec: "16/24", font: "Figtree Regular", sample: "Default paragraph text, field values, and modal descriptions." },
  { className: "type-body-sm", label: "Body small", spec: "14/20", font: "Figtree Regular", sample: "Card descriptions, helper text, and table cells." },
  { className: "type-label", label: "Label", spec: "14/20 · Medium", font: "Figtree Medium", sample: "Form labels" },
  { className: "type-caption", label: "Caption", spec: "12/16", font: "Figtree Regular", sample: "Timestamps, metadata, fine print" },
] as const

/** WCAG relative-luminance contrast ratio between two hex colors. */
export function contrast(a: string, b: string) {
  const lum = (hex: string) => {
    const n = hex.replace("#", "")
    const [r, g, bl] = [0, 2, 4].map((i) => {
      const c = parseInt(n.slice(i, i + 2), 16) / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}
