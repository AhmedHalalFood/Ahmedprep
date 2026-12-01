import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin, Star } from "lucide-react"
import { HideOnHome, ShowOnHome } from "@/components/hide-on-home"
import { SatIntensiveAnnouncementBar } from "@/components/sat-intensive/announcement-bar"
import { MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"
import { ReviewLink } from "@/components/review-link"
import { ShsatIntensiveBar } from "@/components/shsat-intensive-bar"
import { TopContactBar } from "@/components/top-contact-bar"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { BRAND_MOTTO_LINES } from "@/lib/brand"
import { ADDRESS_FULL, ADDRESS_LINE_1, MAPS_URL } from "@/lib/business"
import { intensiveSitewidePromoActive } from "@/lib/intensive-promo"

export async function Header() {
  const showIntensive = await intensiveSitewidePromoActive()
  return (
    <header className="site-header">
      <HideOnHome>
        {showIntensive && <ShsatIntensiveBar />}
        <TopContactBar />
      </HideOnHome>
      <div className="topbar container">
        <div className="brand-group">
          <Link href="/" className="brand" aria-label="AhmedPrep home">
            <Image
              src="/ahmedprep-logo-256.png"
              alt="Ahmed Prep logo"
              width={256}
              height={256}
              priority
              sizes="(max-width: 800px) 46px, 68px"
              className="brand-logo"
            />
            <span className="brand-text">
              <span className="brand-wordmark">
                Ahmed<span className="brand-wordmark-accent">Prep</span>
              </span>
              <small>ASTORIA • QUEENS</small>
            </span>
          </Link>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="header-location"
            aria-label={`AhmedPrep location: ${ADDRESS_FULL}. Opens Google Maps in a new tab.`}
            title={ADDRESS_FULL}
          >
            <MapPin size={16} aria-hidden="true" className="header-location-icon" />
            <span className="header-location-text">
              <span className="header-location-area">Astoria, Queens</span>
              <span className="header-location-street">{ADDRESS_LINE_1}</span>
            </span>
          </a>
          <p className="header-motto">
            <span>{BRAND_MOTTO_LINES[0]}</span> <span>{BRAND_MOTTO_LINES[1]}</span>
          </p>
        </div>
        <div className="utility-nav">
          <ReviewLink location="header" className="header-review-link">
            <Star size={15} aria-hidden="true" fill="currentColor" className="header-review-icon" />
            Write a Google Review
          </ReviewLink>
          <TrackedLink
            href="/free-diagnostic"
            event={EVENTS.diagnosticCtaClick}
            eventProps={{ location: "header" }}
            className="button button-gold"
          >
            Book Free Diagnostic <ArrowUpRight size={16} aria-hidden="true" />
          </TrackedLink>
        </div>
        <MobileNav showIntensive={showIntensive} />
      </div>
      <ShowOnHome>
        <SatIntensiveAnnouncementBar />
      </ShowOnHome>
      <div className="site-nav-bar">
        <div className="container nav-inner">
          <MainNav showIntensive={showIntensive} />
        </div>
      </div>
    </header>
  )
}
