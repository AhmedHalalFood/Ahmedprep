import type { ComponentProps, ReactNode } from "react"
import { TrackedLink } from "@/components/tracked-link"

type Props = {
  href: string
  label: string
  className: string
  children: ReactNode
  tracking?: Pick<ComponentProps<typeof TrackedLink>, "event" | "eventProps">
}

export function PdfViewLink({ href, label, className, children, tracking }: Props) {
  // Both syllabi and student resources open the complete file in the browser's PDF viewer.
  const link = {
    href,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": `${label}, opens in new tab`,
    className,
  }

  return tracking ? (
    <TrackedLink {...link} {...tracking}>
      {children}
    </TrackedLink>
  ) : (
    <a {...link}>{children}</a>
  )
}
