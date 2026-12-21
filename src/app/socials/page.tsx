import Image from "next/image";
import { MapPin } from "lucide-react";
import { SocialsList } from "@/components/socials/socials-list";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { TextLink } from "@/components/shared/text-link";
import { socialLinks, socialsPage } from "@/data/socials";
import { siteConfig } from "@/data/site";
import { toAbsoluteUrl } from "@/lib/qr";
import { buildPageMetadata, serializeJsonLd, socialsJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Socials",
  description:
    "Every place to find Neeraj Butola online: GitHub, LinkedIn, X, YouTube, the blog, the newsletter, a résumé, and email.",
  path: "/socials",
});

export default function SocialsPage() {
  const links = socialLinks.map((link) => ({
    ...link,
    url: toAbsoluteUrl(link.href),
  }));

  return (
    <div className="socials-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(socialsJsonLd(links)) }}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Socials", href: "/socials" },
        ]}
      />
      <div className="socials-layout">
        <header className="socials-intro">
          <Image
            src="/dev-ed-wave.png"
            alt=""
            width={96}
            height={96}
            sizes="96px"
            priority
            className="socials-portrait"
          />
          <h1>{siteConfig.name}</h1>
          <p className="socials-role">{siteConfig.role}</p>
          <p className="socials-bio">{socialsPage.bio}</p>
          <p className="socials-location">
            <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
            {siteConfig.location}
          </p>
          <TextLink href="/" className="socials-home">
            {socialsPage.homeLabel}
          </TextLink>
        </header>
        <section className="socials-links" aria-labelledby="socials-heading">
          <h2 id="socials-heading" className="eyebrow">
            {socialsPage.eyebrow}
          </h2>
          <SocialsList links={links} />
          <p className="socials-hint">{socialsPage.hint}</p>
        </section>
      </div>
    </div>
  );
}
