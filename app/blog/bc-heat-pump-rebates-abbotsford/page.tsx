import { Metadata } from 'next';
import Link from 'next/link';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import { getSettings } from '@/lib/getSettings';

export const metadata: Metadata = {
  title: 'Abbotsford Heat Pump Rebates (Updated December 2026)',
  description:
    'Updated December 5, 2026. Which Abbotsford heat pump rebates are open, paused, closed, or coming in 2027 — electric vs gas heat, and what to save for the federal rebate.',
  alternates: { canonical: 'https://www.abbotsfordhvac.ca/blog/bc-heat-pump-rebates-abbotsford' },
  openGraph: {
    title: 'Abbotsford Heat Pump Rebates (Updated December 2026)',
    description:
      'CleanBC provincial rebates are paused. The Greener Homes Grant and Loan are closed. Here is what Abbotsford homeowners can still check.',
    type: 'article',
    url: 'https://www.abbotsfordhvac.ca/blog/bc-heat-pump-rebates-abbotsford',
    images: ['https://www.abbotsfordhvac.ca/images/heat-pump-vs-furnace-abbotsford-hero.png'],
    locale: 'en_CA',
  },
};

const faqs = [
  {
    q: 'Can I still stack CleanBC, FortisBC, and Canada Greener Homes into $6,000–$11,000?',
    a: 'No. That stack described programs that are paused or closed. Provincially funded CleanBC Better Homes rebates and the Energy Savings Program are paused as of December 1, 2026. The Canada Greener Homes Grant closed on December 31, 2025, and the Greener Homes Loan is closed to new applicants (October 2025). There is no current FortisBC gas-to-electric bonus.',
  },
  {
    q: 'What rebate is actually open for an Abbotsford heat pump?',
    a: 'BC Hydro and FortisBC (electric) still offer up to $4,000 for a whole-home heat pump or $1,500 for a partial system when you replace electric heat, not gas. Some postal codes may still get a BC Hydro community top-up — check eligibility with BC Hydro. The extra $1,000 community bonus ended October 31, 2026. Income-eligible households can also ask BC Hydro or FortisBC about the Canada Greener Homes Affordability Program.',
  },
  {
    q: 'Is the National Heat Pump Rebate open?',
    a: 'It is announced, not open. The Government of Canada announced it on October 8, 2026: $2,000, or up to $10,000 for income-eligible households. The application portal is expected in early 2027. Installs on or after November 1, 2026 may qualify retroactively. No energy audit is required, and the homeowner applies. Details may change. Check Canada.ca.',
  },
  {
    q: 'I have a gas furnace. Do I qualify for the BC Hydro rebate?',
    a: 'No. The remaining BC Hydro and FortisBC heat pump rebate is for replacing electric heat, not gas. Do not plan on a FortisBC gas-to-electric bonus. The federal rebate, once the portal opens, is the program to read on Canada.ca. Income-eligible households can ask their utility about the Canada Greener Homes Affordability Program.',
  },
  {
    q: 'What should I keep if I install before the federal portal opens?',
    a: 'Keep the paid invoice, the AHRI certificate, and the model and serial numbers. The install date needs to be on or after November 1, 2026 for the retroactive window Canada.ca describes. The homeowner applies when the portal opens. Confirm the model is on the eligible product list, because that list can change.',
  },
];

const schemaData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': 'https://www.abbotsfordhvac.ca/blog/bc-heat-pump-rebates-abbotsford#article',
      headline: 'Abbotsford Heat Pump Rebates (Updated December 2026)',
      description:
        'Which heat pump rebates are open, paused, closed, or coming in 2027 for Abbotsford homeowners.',
      image: 'https://www.abbotsfordhvac.ca/images/heat-pump-vs-furnace-abbotsford-hero.png',
      datePublished: '2026-07-25',
      dateModified: '2026-12-05',
      author: { '@type': 'Organization', name: 'AbbotsfordHVAC.ca' },
      publisher: {
        '@type': 'Organization',
        name: 'AbbotsfordHVAC.ca',
        logo: { '@type': 'ImageObject', url: 'https://www.abbotsfordhvac.ca/images/logo.png' },
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.abbotsfordhvac.ca' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.abbotsfordhvac.ca/blog' },
        { '@type': 'ListItem', position: 3, name: 'Abbotsford Heat Pump Rebates', item: 'https://www.abbotsfordhvac.ca/blog/bc-heat-pump-rebates-abbotsford' },
      ],
    },
  ],
};

export default function BCHeatPumpRebatesGuide() {
  const settings = getSettings();

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Header />

      <section className="relative py-20 md:py-28 bg-emerald-900 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/images/heat-pump-vs-furnace-abbotsford-hero.png')` }} />
        <div className="absolute inset-0 bg-emerald-900/70"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="inline-flex items-center gap-2 bg-yellow-400 text-emerald-900 px-4 py-1.5 rounded-full font-bold text-xs mb-6 uppercase tracking-wider">
            Updated December 5, 2026
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Abbotsford Heat Pump Rebates (Updated December 2026)
          </h1>
          <p className="text-lg sm:text-xl text-emerald-100 leading-relaxed">
            Older guides on this site described CleanBC, a FortisBC gas-to-electric bonus, and Canada Greener Homes stacking to $6,000–$11,000. Those programs are paused or closed. Here is the status that matches the official pages as of December 5, 2026.
          </p>
        </div>
      </section>

      <section className="py-10 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">In this guide</h2>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm">
            {[
              ['#status', 'What changed'],
              ['#open', 'What is still open'],
              ['#federal', 'National Heat Pump Rebate'],
              ['#fuel', 'Electric heat vs gas heat'],
              ['#closed', 'What is paused or closed'],
              ['#records', 'What to keep'],
              ['#faq', 'FAQ'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-emerald-700 font-semibold hover:underline">{label}</a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-600 mt-4">
            Short status table with the same facts:{' '}
            <Link href="/rebates" className="text-emerald-700 font-semibold hover:underline">
              Abbotsford heat pump rebates (updated December 2026)
            </Link>
            .
          </p>
        </div>
      </section>

      <article className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-800 leading-relaxed space-y-5">
          <p>
            Rebate pages go stale fast. If a quote or an old article still says “up to $11,000 in BC rebates (2026)” or that the Canada Greener Homes Grant remains available, treat that as outdated. This rewrite uses the program pages linked below. It does not add a rebate those pages do not list.
          </p>

          <h2 id="status" className="text-2xl font-bold text-gray-900 pt-4">What changed</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>The Canada Greener Homes Grant is closed. The document deadline was December 31, 2025. Source: the <a className="text-emerald-700 font-semibold underline" href="https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative" target="_blank" rel="noopener noreferrer">Canada Greener Homes Initiative</a>.</li>
            <li>The Canada Greener Homes Loan is closed to new applicants (October 2025). Same source.</li>
            <li>Provincially funded CleanBC Better Homes rebates and the Energy Savings Program are paused as of December 1, 2026. Sources: <a className="text-emerald-700 font-semibold underline" href="https://betterhomesbc.ca/" target="_blank" rel="noopener noreferrer">Better Homes BC</a> and the <a className="text-emerald-700 font-semibold underline" href="https://betterhomesbc.ca/learn-about-programs/energy-savings-program/energy-savings-program-requirements/" target="_blank" rel="noopener noreferrer">Energy Savings Program requirements</a>.</li>
            <li>There is no current FortisBC gas-to-electric bonus to count on.</li>
            <li>The extra $1,000 community bonus ended October 31, 2026.</li>
          </ul>

          <h2 id="open" className="text-2xl font-bold text-gray-900 pt-4">What is still open</h2>
          <p>
            BC Hydro’s heat pump rebate page still offers up to $4,000 for a whole-home system or $1,500 for a partial system when you replace electric heat. FortisBC electric customers are covered by the same utility-funded offer. BC Hydro says its own rebates and FortisBC-funded rebates were not part of the December 1 provincial pause. Read the current rules on{' '}
            <a className="text-emerald-700 font-semibold underline" href="https://www.bchydro.com/powersmart/residential/rebates-programs/home-renovation/renovating-heating-system.html" target="_blank" rel="noopener noreferrer">
              BC Hydro — heat pump rebates
            </a>
            .
          </p>
          <p>
            Some postal codes may still get a BC Hydro community top-up. Check eligibility with BC Hydro. Do not assume the expired $1,000 community bonus still applies.
          </p>
          <p>
            The Canada Greener Homes Affordability Program (CGHAP) is available in B.C. for income-eligible households through BC Hydro or FortisBC. Apply with the utility named on the{' '}
            <a className="text-emerald-700 font-semibold underline" href="https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-affordability-program.html" target="_blank" rel="noopener noreferrer">
              Canada.ca CGHAP page
            </a>
            . This guide does not quote a dollar amount for CGHAP.
          </p>

          <h2 id="federal" className="text-2xl font-bold text-gray-900 pt-4">National Heat Pump Rebate — announced, not open</h2>
          <p>
            On October 8, 2026 the Government of Canada announced a National Heat Pump Rebate. Households may receive $2,000, or up to $10,000 if they are income-eligible. The application portal is expected in early 2027 and is not open yet. Heat pumps installed on or after November 1, 2026 may qualify retroactively once applications are accepted. No energy audit is required, and the homeowner applies.
          </p>
          <p>
            Word it the way the program is actually written: it is announced, and details may change. Check{' '}
            <a className="text-emerald-700 font-semibold underline" href="https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html" target="_blank" rel="noopener noreferrer">
              Canada.ca — National Heat Pump Rebate
            </a>{' '}
            and the{' '}
            <a className="text-emerald-700 font-semibold underline" href="https://www.canada.ca/en/environment-climate-change/news/2026/10/prime-minister-carney-announces-landmark-investment-to-retrofit-one-million-homes-cutting-energy-costs-and-emissions.html" target="_blank" rel="noopener noreferrer">
              October 8, 2026 announcement
            </a>
            . BC Hydro notes that a household may be able to receive both its utility rebate and this federal rebate later, and that combined rebates cannot exceed the pre-tax invoice. That is not a promise of an $11,000 stack.
          </p>

          <h2 id="fuel" className="text-2xl font-bold text-gray-900 pt-4">Electric heat vs gas heat</h2>
          <p>
            <strong>Electric heat.</strong> This is the case the open utility rebate is written for. Replacing baseboards or an electric furnace with a qualifying heat pump can be up to $4,000 (whole-home) or $1,500 (partial). Check the sizing rules on the BC Hydro page rather than assuming every mini-split qualifies.
          </p>
          <p>
            <strong>Gas heat.</strong> Replacing a gas furnace does not qualify for that utility rebate, and there is no current FortisBC gas-to-electric bonus. A gas-heated home can still be a sensible heat pump install for comfort and cooling. Just do not subtract a provincial fuel-switching bonus that is not on offer. Income-eligible households should ask BC Hydro or FortisBC about CGHAP. Everyone else should read the federal page, because eligibility details may change before the portal opens.
          </p>

          <h2 id="closed" className="text-2xl font-bold text-gray-900 pt-4">Paused and closed programs</h2>
          <p>
            CleanBC Better Homes and the Energy Savings Program are paused as of December 1, 2026. Do not quote “CleanBC up to $6,000” as a current rebate. The Canada Greener Homes Grant and Loan are closed, so they do not “remain available,” and they do not stack on top of a new install.
          </p>
          <p>
            If an installer, article, or old page on this site still lists those amounts, use the{' '}
            <Link href="/rebates" className="text-emerald-700 font-semibold underline">December 2026 rebate page</Link>{' '}
            instead.
          </p>

          <h2 id="records" className="text-2xl font-bold text-gray-900 pt-4">What to keep for the federal rebate</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>The paid invoice and proof of payment.</li>
            <li>The AHRI certificate (AHRI reference number).</li>
            <li>Model and serial numbers for the indoor and outdoor equipment.</li>
            <li>The installation date. Retroactive eligibility, as published, starts November 1, 2026.</li>
          </ul>
          <p>
            You do not book an energy audit for this federal rebate. You, the homeowner, apply when the portal opens. Until then, treat the amount as announced and re-check Canada.ca.
          </p>

          <div className="not-prose bg-blue-600 text-white rounded-2xl p-8 my-10 text-center">
            <h3 className="text-2xl font-bold mb-3">Price the install against current rebates</h3>
            <p className="text-blue-100 mb-6">
              Tell us whether the house heats with electricity or gas. The quote will not assume a closed grant or a paused CleanBC rebate.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50">
                Request a quote
              </Link>
              <a href={`tel:${settings.phoneRaw}`} className="inline-flex items-center justify-center gap-2 border border-white/40 px-8 py-4 rounded-xl font-bold hover:bg-white/10">
                <i className="ri-phone-fill text-xl" aria-hidden="true"></i>
                Call {settings.phoneNumber}
              </a>
            </div>
          </div>

          <h2 id="faq" className="text-2xl font-bold text-gray-900 pt-4">Frequently asked questions</h2>
          <div className="not-prose space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-gray-50 rounded-2xl border border-gray-100 p-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="font-bold text-gray-900 pr-4">{f.q}</h3>
                  <i className="ri-add-line text-xl text-blue-600 group-open:rotate-45 transition-transform flex-shrink-0" aria-hidden="true"></i>
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed text-sm">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="not-prose mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Related pages</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/rebates" className="block p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                <div className="font-bold text-gray-900 mb-1">Rebate status table</div>
                <div className="text-sm text-gray-600">Open, paused, closed, and coming in 2027 — updated December 5, 2026.</div>
              </Link>
              <Link href="/services/heat-pump-abbotsford" className="block p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                <div className="font-bold text-gray-900 mb-1">Heat pump installation in Abbotsford</div>
                <div className="text-sm text-gray-600">Cost ranges and a cold-climate install, with current rebate wording.</div>
              </Link>
              <Link href="/blog/heat-pump-vs-furnace-abbotsford" className="block p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                <div className="font-bold text-gray-900 mb-1">Heat pump vs furnace</div>
                <div className="text-sm text-gray-600">When a heat pump fits an Abbotsford house, aside from the rebate.</div>
              </Link>
              <Link href="/contact" className="block p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                <div className="font-bold text-gray-900 mb-1">Request a quote</div>
                <div className="text-sm text-gray-600">Same contact form used on the rest of the site.</div>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
