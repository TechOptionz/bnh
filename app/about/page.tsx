import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import KeyobPartnerStrip from "@/components/partners/KeyobPartnerStrip";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SocialLinks from "@/components/SocialLinks";
import StatsStrip from "@/components/StatsStrip";
import ValuesCarousel from "@/components/ValuesCarousel";
import { pageMetadata } from "@/lib/seo";
import { C } from "@/lib/site";
import { TEAM } from "@/lib/team";

export const metadata: Metadata = pageMetadata({
  title: "About JCA-BNH",
  description:
    "A growing Queensland firm with global experience — CPAs, Chartered Accountants, a CFA charterholder and Big-4 alumni across four QLD offices.",
  path: "/about",
});

const STATS = [
  { n: "300%", l: "growth this year" },
  { n: "4", l: "QLD offices" },
  { n: "30+ yrs", l: "senior expertise" },
];

const EYEBROW_CHIP: React.CSSProperties = {
  width: 12,
  height: 12,
  borderRadius: 4,
  background: C.cyan,
  display: "inline-block",
  flexShrink: 0,
};

const LEXEND = "var(--font-lexend), Lexend, sans-serif";

/** Small square chip + label, in the style of the reference eyebrows. */
function Eyebrow({ label }: { label: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 18,
      }}
    >
      <span style={EYEBROW_CHIP} />
      <span style={{ fontSize: 14.5, fontWeight: 600, color: C.body }}>
        {label}
      </span>
    </div>
  );
}

/** Neutral stand-in used where a final photo hasn't been supplied yet. */
function ImagePlaceholder({
  ratio = "5 / 6",
  /** Describes the image that will eventually go here (screen readers). */
  label = "Image placeholder",
}: {
  ratio?: string;
  label?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      style={{
        width: "100%",
        aspectRatio: ratio,
        borderRadius: 18,
        background: C.bgAlt,
        border: `1px dashed ${C.border}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        position: "relative",
        zIndex: 1,
      }}
    >
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="3"
          y="4"
          width="18"
          height="16"
          rx="3"
          stroke={C.navy}
          strokeWidth="1.5"
          opacity="0.45"
        />
        <circle cx="8.5" cy="9.5" r="1.75" fill={C.cyan} />
        <path
          d="M4 17l4.5-4.5 3.5 3.5 3-3L20 17"
          stroke={C.cyan}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.02em",
          color: C.body,
          opacity: 0.75,
        }}
      >
        {label}
      </span>
    </div>
  );
}

/** Photo with the soft light-blue rounded square offset behind its corner. */
function AccentImage({
  src,
  alt,
  ratio = "5 / 6",
  corner = "right",
}: {
  /** Omit to render a placeholder until the final photo is supplied. */
  src?: string;
  alt: string;
  ratio?: string;
  corner?: "left" | "right";
}) {
  return (
    <div style={{ position: "relative" }}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={1000}
          height={1200}
          sizes="(max-width: 768px) 90vw, 560px"
          style={{
            width: "100%",
            height: "auto",
            aspectRatio: ratio,
            objectFit: "cover",
            borderRadius: 18,
            display: "block",
            position: "relative",
            zIndex: 1,
            background: C.border,
          }}
        />
      ) : (
        <ImagePlaceholder ratio={ratio} label={alt} />
      )}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: -34,
          ...(corner === "left" ? { left: -34 } : { right: -34 }),
          width: 120,
          height: 120,
          borderRadius: 24,
          background: "#8FD8EB",
        }}
      />
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader floating active="about" />

      {/* Statement hero — solid navy band (like Contact) with breadcrumb + headline */}
      <section
        style={{
          background: `linear-gradient(120deg,${C.navy} 0%,${C.navyDeep} 100%)`,
          padding: "clamp(126px,22vw,170px) 5vw clamp(48px,8vw,72px)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontSize: 14, color: C.mute, marginBottom: 26 }}>
            <Link href="/" className="crumb" style={{ color: C.mute }}>
              Home
            </Link>
            <span style={{ margin: "0 8px" }}>&rsaquo;</span>
            <span style={{ color: C.lightBlue }}>About Us</span>
          </div>
          <h1
            style={{
              fontFamily: LEXEND,
              fontWeight: 600,
              color: "#FFFFFF",
              fontSize: "clamp(40px,5.6vw,74px)",
              lineHeight: 1.08,
              letterSpacing: "-0.015em",
              margin: 0,
              maxWidth: "18ch",
            }}
          >
            Better at money matters, securing your financial future.
          </h1>
        </div>
      </section>

      {/* Full-width team photo below the navy band */}
      <section style={{ background: "#FFFFFF", padding: "clamp(52px,8vw,72px) 5vw 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Image
            src="/assets/placeholder-about-hero.jpg"
            alt="Working at a laptop on a timber desk"
            width={1672}
            height={941}
            sizes="(max-width: 1200px) 90vw, 1200px"
            loading="eager"
            style={{
              width: "100%",
              height: "auto",
              aspectRatio: "16 / 9",
              objectFit: "cover",
              borderRadius: 18,
              display: "block",
            }}
          />
        </div>
      </section>

      {/* About split — copy left, offset accent photo right */}
      <section
        style={{
          background: "#FFFFFF",
          padding: "clamp(60px,9vw,96px) 5vw clamp(72px,11vw,120px)",
          overflowX: "clip",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))",
            gap: "56px 84px",
            alignItems: "start",
          }}
        >
          <div>
            <Eyebrow label="Established. Trusted. Forward-looking." />
            <h2
              style={{
                fontFamily: LEXEND,
                fontWeight: 600,
                color: C.navy,
                fontSize: "clamp(32px,4vw,50px)",
                lineHeight: 1.12,
                letterSpacing: "-0.01em",
                margin: "0 0 26px",
              }}
            >
              About JCA-BNH
            </h2>
            <p style={{ lineHeight: 1.75, fontSize: 16.5, margin: "0 0 18px" }}>
              We partner with business owners, families and individuals across
              Queensland and beyond, providing clarity, direction and advice
              that stands the test of time &mdash; from four locations in
              Ipswich, Springwood, Noosaville and Maroochydore.
            </p>
            <p style={{ lineHeight: 1.75, fontSize: 16.5, margin: "0 0 18px" }}>
              Today, we support our clients with a full suite of services:
              accounting, tax, financial advice and business advisory, bringing
              the right expertise together when it matters most. Our team spans
              CPAs, Chartered Accountants, a CFA charterholder and Big-4
              alumni.
            </p>
            <p style={{ lineHeight: 1.75, fontSize: 16.5, margin: "0 0 34px" }}>
              We don&rsquo;t believe in one-size-fits-all advice. We listen
              first, ask better questions, and work alongside our clients with
              a long-term view &mdash; so they&rsquo;re prepared not just for
              today, but for the years ahead.
            </p>
            <StatsStrip
              stats={STATS}
              variant="inline"
              numberColor={C.orange}
              ruleColor={C.orange}
            />
          </div>
          <AccentImage
            src="/assets/placeholder-about-split.jpg"
            alt="Laptop and an open notebook on a desk"
            ratio="3 / 2"
            corner="right"
          />
        </div>
      </section>

      {/* Values carousel */}
      <section style={{ background: "#FFFFFF", padding: "0 0 clamp(72px,11vw,120px)" }}>
        <ValuesCarousel />
      </section>

      {/* Looking ahead — offset accent photo left, copy + CEO quote right */}
      <section
        style={{
          background: "#FFFFFF",
          padding: "0 5vw clamp(64px,10vw,110px)",
          overflowX: "clip",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))",
            gap: "56px 84px",
            alignItems: "center",
          }}
        >
          <AccentImage
            src="/assets/placeholder-about-portrait.jpg"
            alt="Glasses resting on a laptop on a timber desk"
            corner="right"
          />
          <div>
            <Eyebrow label="About JCA-BNH" />
            <h2
              style={{
                fontFamily: LEXEND,
                fontWeight: 600,
                color: C.navy,
                fontSize: "clamp(32px,4vw,50px)",
                lineHeight: 1.12,
                letterSpacing: "-0.01em",
                margin: "0 0 22px",
              }}
            >
              Looking Ahead
            </h2>
            <p style={{ lineHeight: 1.75, fontSize: 16.5, margin: "0 0 30px" }}>
              JCA-BNH continues to evolve &mdash; growing 300% in the past year
              and welcoming Bachmann Robinson (BachRob) as a sister firm. As
              our clients&rsquo; needs change, so do we. What remains constant
              is our commitment to walking alongside them with confidence,
              capability and care.
            </p>
            <div
              style={{
                background: C.bgAlt,
                borderRadius: 16,
                padding: "28px 30px",
              }}
            >
              <p
                style={{
                  fontFamily: LEXEND,
                  fontWeight: 600,
                  color: C.navy,
                  fontSize: 17.5,
                  lineHeight: 1.6,
                  margin: "0 0 18px",
                }}
              >
                &ldquo;Through continuous learning and exceptional service, we
                build lasting relationships, helping businesses and individuals
                achieve financial success with confidence.&rdquo;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Image
                  src="/assets/team-nayyar.jpg"
                  alt="Nayyar Hayat"
                  width={50}
                  height={50}
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 999,
                    objectFit: "cover",
                  }}
                />
                <div>
                  <div style={{ fontWeight: 700, color: C.navy }}>
                    Nayyar Hayat
                  </div>
                  <div style={{ fontSize: 13.5 }}>
                    CEO, JCA-BNH &amp; BachRob QLD
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 30 }}>
              <SocialLinks label="Follow our journey" size={42} />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "clamp(54px,8vw,76px) 5vw", background: C.bgAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ maxWidth: 640, marginBottom: 44 }}>
            <Eyebrow label="Meet Our Team" />
            <h2
              style={{
                fontFamily: LEXEND,
                fontWeight: 600,
                color: C.navy,
                fontSize: "clamp(28px,3vw,38px)",
                lineHeight: 1.18,
                letterSpacing: "-0.01em",
                margin: "0 0 16px",
              }}
            >
              The people behind the numbers
            </h2>
            <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.75 }}>
              Senior advisers who stay hands-on from the first conversation
              through to long-term strategy.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))",
              gap: 24,
            }}
          >
            {TEAM.slice(0, 3).map((m) => (
              <Link
                key={m.slug}
                href={`/team/${m.slug}`}
                className="team-card"
                style={{
                  display: "block",
                  color: "inherit",
                  position: "relative",
                  borderRadius: 16,
                  overflow: "hidden",
                  aspectRatio: "4 / 5",
                  background: C.border,
                }}
              >
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  style={{
                    objectFit: "cover",
                    objectPosition: "top",
                    display: "block",
                  }}
                />
                {/* Name + role pinned to the bottom; bio slides open on hover */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: "70px 24px 24px",
                    background:
                      "linear-gradient(180deg, rgba(14,27,51,0) 0%, rgba(14,27,51,0.55) 40%, rgba(14,27,51,0.88) 100%)",
                    color: "#FFFFFF",
                  }}
                >
                  <div
                    style={{
                      fontFamily: LEXEND,
                      fontWeight: 600,
                      fontSize: 22,
                      lineHeight: 1.2,
                      marginBottom: 4,
                    }}
                  >
                    {m.name}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#C9E9F4",
                    }}
                  >
                    {m.role}
                  </div>
                  <div className="team-bio">
                    <p
                      style={{
                        overflow: "hidden",
                        margin: 0,
                        paddingTop: 12,
                        fontSize: 13.5,
                        lineHeight: 1.55,
                        color: "#E3EAF6",
                      }}
                    >
                      {m.bio}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link
              href="/team"
              className="btn-orange"
              style={{
                background: C.orange,
                color: "#FFFFFF",
                padding: "14px 28px",
                borderRadius: 8,
                fontWeight: 700,
                fontSize: 16,
                display: "inline-block",
              }}
            >
              Meet the full team &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Technology partner — slim strip between the team and the closing CTA */}
      <KeyobPartnerStrip />

      <CtaBand
        heading="Work with a team that puts you first"
        body="Meet us over a free 30-minute consultation and see how we can help with your tax, accounting or financial goals."
      />

      <SiteFooter omit={["about"]} />
    </>
  );
}
