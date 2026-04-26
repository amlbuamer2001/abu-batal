"use client"

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg group-[.toaster]:rounded-xl group-[.toaster]:p-4 group-[.toaster]:min-w-[350px]",
          description: "group-[.toast]:text-muted-foreground group-[.toast]:text-base",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:font-medium",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground group-[.toast]:font-medium",
          title: "group-[.toast]:text-lg group-[.toast]:font-semibold",
          success: "group-[.toast]:border-green-500/50 group-[.toast]:bg-green-50 group-[.toast]:text-green-900 group-[.toast]:dark:bg-green-950 group-[.toast]:dark:text-green-100",
          error: "group-[.toast]:border-destructive/50 group-[.toast]:bg-red-50 group-[.toast]:text-red-900 group-[.toast]:dark:bg-red-950 group-[.toast]:dark:text-red-100",
          info: "group-[.toast]:border-primary/50 group-[.toast]:bg-primary/5 group-[.toast]:text-primary group-[.toast]:dark:bg-primary/20 group-[.toast]:dark:text-primary-foreground",
          warning: "group-[.toast]:border-yellow-500/50 group-[.toast]:bg-yellow-50 group-[.toast]:text-yellow-900 group-[.toast]:dark:bg-yellow-950 group-[.toast]:dark:text-yellow-100",
        },
      }}
      icons={{
        success: <CircleCheckIcon className="size-6 text-green-600 dark:text-green-400" />,
        info: <InfoIcon className="size-6 text-primary" />,
        warning: <TriangleAlertIcon className="size-6 text-yellow-600 dark:text-yellow-400" />,
        error: <OctagonXIcon className="size-6 text-destructive" />,
        loading: <Loader2Icon className="size-6 animate-spin text-primary" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
