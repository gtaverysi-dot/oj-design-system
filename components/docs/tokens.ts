// Display data for the docs site. Values mirror app/globals.css — if you
// change a token there, update it here too.

export type Swatch = { name: string; hex: string; note?: string }

export const palettes: { name: string; token: string; swatches: Swatch[] }[] = [
  {
    name: "Brand blue",
    token: "blue",
    swatches: [
      { name: "50", hex: "#F5F9FA", note: "Backgrounds, secondary button" },
      { name: "100", hex: "#E6F0F5", note: "Hover surface" },
      { name: "200", hex: "#C5DCE8" },
      { name: "300", hex: "#94BDD4" },
      { name: "400", hex: "#5B96B8" },
      { name: "500", hex: "#2C7099" },
      { name: "600", hex: "#0F5A87", note: "Info" },
      { name: "700", hex: "#024570", note: "Primary" },
      { name: "800", hex: "#01375A", note: "Primary hover" },
      { name: "900", hex: "#012A45", note: "Primary pressed" },
      { name: "950", hex: "#001B2E" },
    ],
  },
  {
    name: "Accent green",
    token: "green",
    swatches: [
      { name: "50", hex: "#F7FAF5", note: "Accent background" },
      { name: "100", hex: "#EAF4E2" },
      { name: "200", hex: "#D3E9C2", note: "Success border" },
      { name: "300", hex: "#B2D899" },
      { name: "400", hex: "#92C86E" },
      { name: "500", hex: "#73B743" },
      { name: "600", hex: "#5A9A31", note: "Accent (highlight)" },
      { name: "700", hex: "#447A25", note: "Accent hover · Success text" },
      { name: "800", hex: "#34601D", note: "Accent pressed" },
      { name: "900", hex: "#243F15" },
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
      { token: "--primary", className: "bg-primary", hex: "#024570", usage: "Primary buttons, links, active states, focus" },
      { token: "--primary-hover", className: "bg-primary-hover", hex: "#01375A", usage: "Primary hover" },
      { token: "--secondary", className: "bg-secondary", hex: "#F5F9FA", usage: "Secondary buttons, tinted sections & cards" },
      { token: "--secondary-foreground", className: "text-secondary-foreground", hex: "#024570", usage: "Text on secondary" },
      { token: "--highlight", className: "bg-highlight", hex: "#5A9A31", usage: "Accent: promos, upgrades, featured tags. White text — 3.4:1 contrast, AA Large only" },
      { token: "--highlight-subtle", className: "bg-highlight-subtle", hex: "#F7FAF5", usage: "Accent-tinted backgrounds" },
    ],
  },
  {
    name: "Surfaces & text",
    tokens: [
      { token: "--background", className: "bg-background", hex: "#FFFFFF", usage: "Page background" },
      { token: "--foreground", className: "text-foreground", hex: "#1A1A1A", usage: "Headings & body text" },
      { token: "--muted-foreground", className: "text-muted-foreground", hex: "#6B6B6B", usage: "Descriptions, captions, helper text" },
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
  { name: "Success", key: "success", solid: "#447A25", subtle: "#F7FAF5", border: "#D3E9C2", usage: "Hired, verified, saved, payment sent" },
  { name: "Warning", key: "warning", solid: "#B54708", subtle: "#FFFAEB", border: "#FEDF89", usage: "Pending review, expiring soon, incomplete profile" },
  { name: "Destructive", key: "destructive", solid: "#D92D20", subtle: "#FEF3F2", border: "#FECDCA", usage: "Errors, delete, reject, cancel subscription" },
  { name: "Info", key: "info", solid: "#0F5A87", subtle: "#F5F9FA", border: "#C5DCE8", usage: "Tips, neutral system notices" },
] as const

export const typeScale = [
  { className: "type-display", label: "Display", spec: "56/64 · -2% (40/48 mobile)", font: "Roboto Flex SemiBold", sample: "Hire the best Filipino talent" },
  { className: "type-h1", label: "Heading 1", spec: "40/48 · -2% (32/40 mobile)", font: "Roboto Flex SemiBold", sample: "Find your next virtual assistant" },
  { className: "type-h2", label: "Heading 2", spec: "32/40 · -1% (28/36 mobile)", font: "Roboto Flex SemiBold", sample: "Featured job posts" },
  { className: "type-h3", label: "Heading 3", spec: "24/32 · -1%", font: "Roboto Flex SemiBold", sample: "Senior Graphic Designer" },
  { className: "type-h4", label: "Heading 4", spec: "20/28", font: "Roboto Flex SemiBold", sample: "Card & modal titles" },
  { className: "type-h5", label: "Heading 5", spec: "18/24", font: "Roboto Flex SemiBold", sample: "Sub-section title" },
  { className: "type-h6", label: "Heading 6", spec: "16/24", font: "Roboto Flex SemiBold", sample: "Small group title" },
  { className: "type-body-lg", label: "Body large", spec: "18/28", font: "Inter Regular", sample: "Lead paragraphs and hero descriptions." },
  { className: "type-body", label: "Body", spec: "16/24", font: "Inter Regular", sample: "Default paragraph text, field values, and modal descriptions." },
  { className: "type-body-sm", label: "Body small", spec: "14/20", font: "Inter Regular", sample: "Card descriptions, helper text, and table cells." },
  { className: "type-label", label: "Label", spec: "14/20 · Medium", font: "Inter Medium", sample: "Form labels" },
  { className: "type-caption", label: "Caption", spec: "12/16", font: "Inter Regular", sample: "Timestamps, metadata, fine print" },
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
