import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { PracticeHero, PracticeNav } from "@/components/weekly-practice/practice-blocks"
import { HUNTER_CHALLENGE_PATH, formatHunterDate } from "@/lib/hunter-weekly-challenge"
import { getPublishedHunterEditions } from "@/lib/hunter-weekly-challenge-editions"
import { absoluteUrl, baseOpenGraph, webPageSchema } from "@/lib/seo"

export const dynamic = "force-dynamic"
const TITLE = "Free Hunter Entrance Exam Practice | AhmedPrep"
const DESCRIPTION = "Ten original weekly Hunter College High School entrance exam practice questions: advanced reading, no-calculator mathematics, instant scoring and detailed explanations."
export const metadata: Metadata = { title: {absolute:TITLE}, description:DESCRIPTION, alternates:{canonical:absoluteUrl(HUNTER_CHALLENGE_PATH)}, openGraph:{...baseOpenGraph,title:TITLE,description:DESCRIPTION,url:absoluteUrl(HUNTER_CHALLENGE_PATH)} }

export default function HunterPracticePage() {
  const [latest,...archive] = getPublishedHunterEditions()
  return <>
    <JsonLd data={webPageSchema({path:HUNTER_CHALLENGE_PATH,name:TITLE,description:DESCRIPTION,type:"CollectionPage"})}/>
    <Breadcrumbs items={[{label:"Weekly Practice",href:"/weekly-practice"},{label:"Hunter",href:HUNTER_CHALLENGE_PATH}]}/>
    <PracticeHero id="hunter-practice-title" eyebrow="Free · Original AhmedPrep academic content" title="Hunter Weekly Challenge" intro="Advanced reading and no-calculator mathematics for prospective Hunter College High School students. Ten original questions, detailed explanations and instant results. No registration required."/>
    <PracticeNav current={HUNTER_CHALLENGE_PATH}/>
    <section className="bg-warm py-10"><div className="container max-w-3xl space-y-6">
      <div className="rounded-xl border border-gold bg-white p-6">
        <p className="eyebrow blue">Advanced Hunter Level</p>
        <h2 className="mt-2 text-2xl font-extrabold text-navy">{latest ? "This week's challenge" : "First challenge launches December 14, 2026"}</h2>
        <p className="mt-3 leading-relaxed text-ink">5 Reading · 5 Math · 20 minutes suggested · Free</p>
        {latest ? <><p className="mt-2 text-sm text-subtle">{formatHunterDate(latest.date)}</p><Link className="button button-gold mt-4" href={HUNTER_CHALLENGE_PATH+"/"+latest.date}>Start this week's challenge</Link></> : <p className="mt-3 text-sm text-subtle">New reviewed editions are released Mondays at midnight Eastern. Check back on launch day.</p>}
      </div>
      <div className="rounded-xl border border-line bg-white p-6">
        <h2 className="text-xl font-extrabold text-navy">Challenge archive</h2>
        {archive.length ? <ul className="mt-3 space-y-3">{archive.map(e=><li key={e.date}><Link className="text-link" href={HUNTER_CHALLENGE_PATH+"/"+e.date}>{formatHunterDate(e.date)} challenge</Link></li>)}</ul> : <p className="mt-2 text-subtle">Earlier editions will appear here as new challenges are released.</p>}
      </div>
      <div className="rounded-xl border border-line bg-white p-6">
        <h2 className="text-xl font-extrabold text-navy">Explore Hunter preparation</h2>
        <p className="mt-2 text-ink">Build analytical reading and mathematical reasoning with original practice. For structured preparation, explore our Hunter program.</p>
        <Link href="/hunter" className="text-link mt-3">Hunter Test Prep</Link>
        <p className="mt-4 text-xs text-subtle">World-Class Prep at an Affordable Price. AhmedPrep is independent and not affiliated with or endorsed by Hunter College High School. These are practice questions, not official examination items or admission predictions.</p>
      </div>
    </div></section>
  </>
}
