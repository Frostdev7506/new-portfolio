"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import {
  ArrowUpRight,
  AtSign,
  Check,
  Copy,
  FileText,
  Github,
  Mail,
  NotebookPen,
  QrCode,
  X as CloseIcon,
  Youtube,
} from "lucide-react";
import { LinkedinIcon, XIcon } from "@/components/shared/brand-icons";
import type { SocialIcon, SocialLink } from "@/data/socials";
import { qrSvg } from "@/lib/qr";

type LinkWithUrl = SocialLink & { url: string };

function SocialGlyph({ icon, size = 20 }: { icon: SocialIcon; size?: number }) {
  switch (icon) {
    case "github":
      return <Github size={size} strokeWidth={1.75} aria-hidden="true" />;
    case "linkedin":
      return <LinkedinIcon size={size} aria-hidden="true" />;
    case "x":
      return <XIcon size={size} aria-hidden="true" />;
    case "youtube":
      return <Youtube size={size} strokeWidth={1.75} aria-hidden="true" />;
    case "blog":
      return <NotebookPen size={size} strokeWidth={1.75} aria-hidden="true" />;
    case "newsletter":
      return <Mail size={size} strokeWidth={1.75} aria-hidden="true" />;
    case "resume":
      return <FileText size={size} strokeWidth={1.75} aria-hidden="true" />;
    case "email":
      return <AtSign size={size} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function RowContent({ link }: { link: LinkWithUrl }) {
  return (
    <>
      <span className="social-icon">
        <SocialGlyph icon={link.icon} />
      </span>
      <span className="social-copy">
        <span className="social-label">{link.label}</span>
        <span className="social-handle">{link.handle}</span>
      </span>
      <ArrowUpRight
        className="social-arrow"
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      {link.external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
}

export function SocialsList({ links }: { links: readonly LinkWithUrl[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const copyRequest = useRef(0);
  const active = links.find((link) => link.id === activeId) ?? null;
  const activeValue =
    active?.icon === "email" ? active.handle : (active?.url ?? "");
  const qr = useMemo(() => (active ? qrSvg(active.url) : ""), [active]);

  function close() {
    copyRequest.current += 1;
    setActiveId(null);
    setCopyState("idle");
  }

  async function copyLink(value: string) {
    const request = ++copyRequest.current;
    try {
      await navigator.clipboard.writeText(value);
      if (copyRequest.current === request) setCopyState("copied");
    } catch {
      if (copyRequest.current === request) setCopyState("error");
    }
  }

  return (
    <>
      <ul className="socials-list">
        {links.map((link) => {
          const content = <RowContent link={link} />;
          return (
            <li className="social-row" key={link.id}>
              {link.href.startsWith("/") ? (
                <Link className="social-link" href={link.href}>
                  {content}
                </Link>
              ) : (
                <a
                  className="social-link"
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {content}
                </a>
              )}
              <button
                type="button"
                className="social-qr-button"
                aria-label={`Show QR code for ${link.label}`}
                aria-haspopup="dialog"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  copyRequest.current += 1;
                  setCopyState("idle");
                  setActiveId(link.id);
                }}
              >
                <QrCode size={19} strokeWidth={1.75} aria-hidden="true" />
                <span className="social-qr-label" aria-hidden="true">
                  QR
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Dialog.Root
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) close();
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="social-qr-overlay" />
          {active && (
            <Dialog.Content
              ref={dialogRef}
              className="social-qr-dialog"
              onOpenAutoFocus={(event) => {
                event.preventDefault();
                dialogRef.current?.focus();
              }}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                triggerRef.current?.focus();
              }}
            >
              <Dialog.Close
                className="social-qr-close"
                aria-label="Close QR code"
              >
                <CloseIcon size={20} strokeWidth={1.75} aria-hidden="true" />
              </Dialog.Close>
              <div className="social-qr-body">
                <Dialog.Title className="social-qr-title">
                  {active.label}
                </Dialog.Title>
                <Dialog.Description className="social-qr-description">
                  Point your phone camera at this code to open the link on another
                  device.
                </Dialog.Description>
                <div
                  className="social-qr-art"
                  role="img"
                  aria-label={`QR code for ${active.label}`}
                  dangerouslySetInnerHTML={{ __html: qr }}
                />
                <p className="social-qr-url">{activeValue}</p>
                <div className="social-qr-actions">
                  <button
                    type="button"
                    className="social-qr-copy"
                    onClick={() => copyLink(activeValue)}
                  >
                    {copyState === "copied" ? (
                      <Check size={18} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Copy size={18} strokeWidth={1.75} aria-hidden="true" />
                    )}
                    {copyState === "copied"
                      ? "Copied"
                      : copyState === "error"
                        ? "Copy failed"
                        : active.icon === "email"
                          ? "Copy email"
                          : "Copy link"}
                  </button>
                  <a
                    className="social-qr-open"
                    href={active.href}
                    {...(active.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {active.icon === "email" ? "Send email" : "Open link"}
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {active.external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                </div>
                <p className="sr-only" role="status">
                  {copyState === "copied"
                    ? active.icon === "email"
                      ? "Email address copied to clipboard"
                      : "Link copied to clipboard"
                    : copyState === "error"
                      ? "Could not copy. Select the address above to copy it."
                      : ""}
                </p>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
