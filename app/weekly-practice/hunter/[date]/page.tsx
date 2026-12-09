import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { HunterQuiz } from "@/components/weekly-practice/hunter-quiz"
import { HUNTER_CHALLENGE_PATH, formatHunterDate } from "@/lib/hunter-weekly-challenge"
import { getPublishedHunterEditions } from "@/lib/hunter-weekly-challenge-editions"
import { absoluteUrl, baseOpenGraph, webPageSchema } from "@/lib/seo"

export const dynamic = "force-dynamic"
type Props = {params:Promise<{date:string}>}
function findEdition(date:string) { return getPublishedHunterEditions().find(e=>e.date===date) }
const DESCRIPTION = "Original advanced Hunter entrance exam reading and no-calculator math practice. Ten questions, instant scoring, detailed answer explanations and strategies."
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {date}=await params
  const e=findEdition(date)
  if(!e) return {title:"Challenge unavailable",robots:{index:false,follow:false}}
  const title="Hunter Weekly Challenge: "+formatHunterDate(date)+" | AhmedPrep"
  const url=absoluteUrl(HUNTER_CHALLENGE_PATH+"/"+date)
  return {title:{absolute:title},description:DESCRIPTION,alternates:{canonical:url},openGraph:{...baseOpenGraph,title,description:DESCRIPTION,url}}
}
export default async function HunterEditionPage({params}:Props) {
  const {date}=await params
  const edition=findEdition(date)
  if(!edition) notFound()
  const path=HUNTER_CHALLENGE_PATH+"/"+date
  const title="Hunter Weekly Challenge · "+formatHunterDate(date)
  return <>
    <JsonLd data={webPageSchema({path,name:title,description:DESCRIPTION,type:"WebApplication"})}/>
    <Breadcrumbs items={[{label:"Weekly Practice",href:"/weekly-practice"},{label:"Hunter",href:HUNTER_CHALLENGE_PATH},{label:formatHunterDate(date),href:path}]}/>
    <section className="bg-navy py-8 text-white"><div className="container max-w-3xl">
      <p className="text-sm font-bold text-gold">AHMEDPREP · ADVANCED HUNTER LEVEL</p>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h1>
      <p className="mt-3">World-Class Prep at an Affordable Price.</p>
    </div></section>
    <section className="bg-warm py-8"><div className="container max-w-3xl">
      <HunterQuiz key={date} edition={edition}/>
      <div className="mt-6 rounded-xl border border-line bg-white p-5">
        <Link href={HUNTER_CHALLENGE_PATH} className="text-link">Return to Hunter challenge archive</Link>
        <p className="mt-3 text-xs text-subtle">Original AhmedPrep practice. Not affiliated with or endorsed by Hunter College High School.</p>
      </div>
    </div></section>
  </>
}
