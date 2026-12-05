import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import LeadForm from '../../../components/feature/LeadForm';
import { Metadata } from 'next';
import Link from 'next/link';
import { getSettings } from '@/lib/getSettings';
import geoData from '@/lib/data/geo-service-data.json';

export const metadata: Metadata = {
  title: 'Heat Pump Abbotsford BC — Cold-Climate Installs & Current Rebates',
  description:
    'Heat pump install in Abbotsford, BC — cold-climate systems rated -25°C. Up to $4,000 from BC Hydro or FortisBC when replacing electric heat. A federal rebate of $2,000 (up to $10,000 if income-eligible) was announced for 2027. Installed ranges $4,000 (mini-split) to $18,000 (ducted).',
  alternates: { canonical: 'https://www.abbotsfordhvac.ca/services/heat-pump-abbotsford' },
  other: {
    'last-modified': new Date().toISOString(),
  },
  openGraph: {
    title: 'Heat Pump Abbotsford BC — Cold-Climate Installs & Current Rebates',
    description:
      'Cold-climate heat pump install for Fraser Valley homes — current rebate status, real cost ranges, honest sizing.',
    images: ['https://www.abbotsfordhvac.ca/images/ductless-mini-split-abbotsford-hero.png'],
    type: 'website',
    locale: 'en_CA',
  },
};

const faqs = [
  {
    q: 'How much does a heat pump cost installed in Abbotsford?',
    a: 'Ducted central heat pump (replaces or adds to existing furnace): $8,000–$18,000 installed depending on size (2–5 ton), efficiency rating, and ductwork condition. 1-zone ductless mini-split: $4,000–$6,500. 3–4 zone ductless system: $9,000–$18,000. Those are before rebates. As of December 5, 2026, a utility rebate of up to $4,000 (whole-home) or $1,500 (partial) applies when you replace electric heat, not gas. A federal National Heat Pump Rebate of $2,000, or up to $10,000 for income-eligible households, was announced and is not open yet.',
  },
  {
    q: 'Do heat pumps actually work in Abbotsford\'s climate?',
    a: 'Yes — modern cold-climate heat pumps (Mitsubishi H2i, Daikin Aurora, LG Extreme, etc.) rated for -25°C or colder work well below Abbotsford\'s coldest winter temperatures. Fraser Valley rarely drops below -10°C, so any modern cold-climate heat pump handles it comfortably. Older heat pumps (pre-2015) struggled below -5°C — not a concern with current equipment.',
  },
  {
    q: 'What rebates are available for heat pumps in BC right now (December 2026)?',
    a: 'Provincially funded CleanBC Better Homes rebates and the Energy Savings Program are paused as of December 1, 2026. BC Hydro and FortisBC still offer up to $4,000 for a whole-home heat pump or $1,500 for a partial system when you replace electric heat, not gas. There is no current FortisBC gas-to-electric bonus. The Canada Greener Homes Grant and Loan are closed. A federal National Heat Pump Rebate — $2,000, or up to $10,000 for income-eligible households — was announced October 8, 2026; the portal is expected in early 2027 and is not open yet. Details may change. Check Canada.ca, or see the December 2026 rebate page on this site.',
  },
  {
    q: 'Should I replace my old furnace with a heat pump or a new furnace?',
    a: 'Depends on: (1) whether you also want cooling — a heat pump gives you both, (2) your electricity and gas rates (the consumer carbon tax was removed in 2025, so do not assume an annual carbon-tax increase), (3) whether a current rebate applies to your fuel type, (4) home efficiency — a leaky home cancels out heat pump gains. For most Fraser Valley homes with reasonable insulation, a cold-climate heat pump wins on 10-year cost. For older leaky homes, insulate first.',
  },
  {
    q: 'Heat pump vs ductless mini-split — which for my Abbotsford home?',
    a: 'Have existing ductwork in good condition → ducted central heat pump. No ducts (electric baseboard heat, radiant, or hot water) → ductless mini-split. Adding cooling to a suite, basement, or bonus room only → single-zone mini-split. Multi-storey with different needs per floor → multi-zone mini-split system.',
  },
  {
    q: 'How long does a heat pump last in Abbotsford\'s climate?',
    a: 'Cold-climate heat pumps typically last 15–20 years with annual maintenance. Compressor is the wear part — a good installation, correct sizing, and annual service extend life significantly. Coastal humidity (Fraser Valley is moderate, not coastal-severe) doesn\'t materially reduce lifespan.',
  },
  {
    q: 'Will a heat pump lower my heating bill?',
    a: 'Usually yes, but it depends on your current fuel. Switching from oil or propane to a heat pump: dramatic savings, often 40–60% off heating cost. Switching from natural gas: modest savings (10–25%) and you also get cooling. Switching from electric baseboards: significant savings, often 50%+, and that is the case the current utility rebate is written for. Run the numbers with a local installer.',
  },
  {
    q: 'Do you install heat pumps in Mission and outlying Fraser Valley?',
    a: 'Yes — full Fraser Valley coverage for heat pump installs: Abbotsford, Mission, Chilliwack, Hatzic, Dewdney, Glen Valley, Silverhill. We will tell you which rebates still apply to your fuel type. The federal National Heat Pump Rebate is applied for by the homeowner, and that portal is not open yet. Call to confirm for outlying addresses.',
  },
];

const pageSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Heat Pump Installation in Abbotsford, BC',
    description:
      'Cold-climate heat pump installation for Abbotsford homes — ducted central and ductless mini-split, with current rebate status checked before you commit.',
    provider: { '@type': 'HVACBusiness', '@id': 'https://www.abbotsfordhvac.ca/#business' },
    areaServed: [
      { '@type': 'City', name: 'Abbotsford' },
      { '@type': 'City', name: 'Mission' },
      { '@type': 'AdministrativeArea', name: 'Fraser Valley Regional District' },
    ],
    serviceType: [
      'Heat Pump Installation',
      'Cold-Climate Heat Pump',
      'Ductless Mini-Split Installation',
      'Ducted Central Heat Pump',
      'Heat Pump Service',
      'Heat Pump Rebate Guidance',
    ],
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'CAD',
      lowPrice: '4000',
      highPrice: '18000',
      offerCount: '4',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.abbotsfordhvac.ca' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.abbotsfordhvac.ca/services/heating' },
      { '@type': 'ListItem', position: 3, name: 'Heat Pump Abbotsford', item: 'https://www.abbotsfordhvac.ca/services/heat-pump-abbotsford' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

export default function HeatPumpAbbotsford() {
  const settings = getSettings();

  const benefits = [
    { icon: 'ri-temp-hot-line', title: 'Heating + Cooling in One', body: 'One system handles both winter heat and summer cooling. Simpler than furnace + AC, less to maintain, one contractor.' },
    { icon: 'ri-plant-line', title: 'Lower Carbon Footprint', body: 'Modern heat pumps produce 60–70% less CO2 than gas furnaces on BC\'s (mostly hydro) grid. Matters for future resale.' },
    { icon: 'ri-money-euro-circle-line', title: 'Current rebates, not last year’s stack', body: 'Up to $4,000 from BC Hydro or FortisBC when you replace electric heat. A federal rebate was announced for 2027 and is not open yet. CleanBC provincial rebates are paused.' },
    { icon: 'ri-flashlight-line', title: '3–4× More Efficient Than Electric Baseboards', body: 'For every 1 kWh of electricity in, a heat pump moves 3–4 kWh of heat. Baseboards are 1:1. Massive winter bill drop.' },
    { icon: 'ri-shield-check-line', title: 'Rated for -25°C Cold', body: 'Modern cold-climate models work well below Fraser Valley\'s coldest winter. No backup heat needed for typical Abbotsford weather.' },
    { icon: 'ri-time-line', title: '15–20 Year Lifespan', body: 'Comparable to furnace + AC combined. Annual maintenance keeps efficiency and lifespan on track.' },
  ];

  const rebates = [
    { name: 'BC Hydro / FortisBC (electric) heat pump rebate', status: 'Open', amount: 'Up to $4,000 whole-home, or $1,500 partial', details: 'Only when replacing electric heat, not gas. Some postal codes may still get a BC Hydro community top-up — check eligibility with BC Hydro. The extra $1,000 community bonus ended October 31, 2026.', link: 'https://www.bchydro.com/powersmart/residential/rebates-programs/home-renovation/renovating-heating-system.html' },
    { name: 'National Heat Pump Rebate (federal)', status: 'Coming 2027', amount: '$2,000, or up to $10,000 if income-eligible', details: 'Announced October 8, 2026. The portal is expected in early 2027 and is not open yet. Installs on or after November 1, 2026 may qualify retroactively. No energy audit; the homeowner applies. Details may change — check Canada.ca.', link: 'https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html' },
    { name: 'Canada Greener Homes Affordability Program', status: 'Open', amount: 'Income-eligible households', details: 'Available in B.C. through BC Hydro or FortisBC. No dollar amount is quoted here.', link: 'https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-affordability-program.html' },
    { name: 'CleanBC Better Homes and Energy Savings Program', status: 'Paused', amount: 'Paused December 1, 2026', details: 'Provincially funded rebates are paused. The Canada Greener Homes Grant (document deadline December 31, 2025) and Loan (closed to new applicants in October 2025) are closed.', link: 'https://betterhomesbc.ca/' },
  ];

  const costs = [
    { label: '1-zone ductless mini-split (installed)', range: '$4,000 – $6,500', note: 'Great for suites, bonus rooms, or homes without ducts' },
    { label: '2–3 zone ductless system', range: '$7,000 – $12,000', note: 'Multiple indoor heads sharing one outdoor unit' },
    { label: '4+ zone ductless system', range: '$12,000 – $18,000', note: 'Whole-house ductless for larger homes without ductwork' },
    { label: 'Ducted central heat pump (2–3 ton)', range: '$8,000 – $12,000', note: 'Replaces or supplements furnace + AC in typical Abbotsford homes' },
    { label: 'Ducted central heat pump (4–5 ton)', range: '$12,000 – $18,000', note: 'Larger homes; higher efficiency costs more upfront. Check which rebate still applies.' },
    { label: 'Backup electric heat strip', range: '+$500 – $1,200', note: 'Optional; adds resilience for extreme cold snaps' },
    { label: 'Annual heat pump service', range: '$200 – $350', note: 'Filter, coil clean, refrigerant check, drain flush' },
    { label: 'Panel upgrade (if needed)', range: '+$2,000 – $4,500', note: 'Older homes with 60–100A panels may need upgrade for heat pump load' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-emerald-900">
        <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url('/images/ductless-mini-split-abbotsford-hero.png')` }} />
        <div className="absolute inset-0 bg-emerald-900/70" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="text-white lg:col-span-3">
              <p className="text-emerald-200 font-semibold uppercase tracking-wider text-sm mb-3">Abbotsford & Fraser Valley</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Heat Pump Install in <span className="text-emerald-300">Abbotsford, BC</span>
              </h1>
              <p className="text-lg sm:text-xl mb-8 text-gray-100 leading-relaxed">
                One system for heating and cooling. Cold-climate heat pumps handle Abbotsford winters. Replacing electric heat can still qualify for up to <span className="text-emerald-300 font-bold">$4,000</span> from BC Hydro or FortisBC. A federal rebate was announced and is not open yet. Real cost ranges, no-pressure sizing advice.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={`tel:${settings.phoneRaw}`} className="bg-white text-emerald-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-emerald-50 transition-all shadow-xl inline-flex items-center justify-center gap-2">
                  <i className="ri-phone-fill text-2xl"></i>
                  Call {settings.phoneNumber}
                </a>
                <Link href="#rebates" className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2">
                  <i className="ri-gift-line"></i>
                  See current rebates
                </Link>
              </div>
            </div>
            <div className="lg:col-span-2">
              <LeadForm source="heat-pump-abbotsford-hero" compact heading="Get a heat pump quote" subheading="Includes current rebate status and honest sizing advice." />
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-8 bg-emerald-50 border-b border-emerald-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-800 leading-relaxed">
            <span className="font-bold">Cold-climate heat pump specialists in Abbotsford</span> — honest sizing (no oversized systems), a check of which rebates still apply, and real 10-year cost math before you commit.
          </p>
        </div>
      </section>

      {/* Why heat pump */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why Abbotsford Homeowners Are Choosing Heat Pumps</h2>
            <p className="text-lg text-gray-600">Six reasons the math has changed in the last 5 years — and one where it hasn&apos;t.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-emerald-200 transition-all">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                  <i className={`${b.icon} text-2xl text-emerald-600`} aria-hidden="true"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 max-w-3xl mx-auto p-6 bg-amber-50 border border-amber-200 rounded-2xl">
            <p className="text-sm text-amber-900 leading-relaxed">
              <span className="font-bold">Honest caveat:</span> heat pumps aren&apos;t right for every home. If your insulation is poor or your electrical panel is undersized, insulate first or budget for a panel upgrade. A good installer will walk you through this before quoting.
            </p>
          </div>
        </div>
      </section>

      {/* Rebates */}
      <section id="rebates" className="py-16 bg-emerald-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Heat Pump Rebates (Updated December 2026)</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These programs do not stack to $6,000–$11,000. Provincial CleanBC funding is paused, and the Canada Greener Homes Grant and Loan are closed. Amounts below are the ones still published.
            </p>
          </div>
          <div className="space-y-4">
            {rebates.map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <i className="ri-money-dollar-circle-fill text-2xl text-emerald-600"></i>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-baseline gap-3 mb-1">
                      <h3 className="font-bold text-gray-900 text-lg">{r.name}</h3>
                      <span className="text-xs font-bold uppercase tracking-wide text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">{r.status}</span>
                      <span className="text-emerald-700 font-bold">{r.amount}</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{r.details}</p>
                    <a href={r.link} target="_blank" rel="noopener noreferrer" className="inline-block text-emerald-600 hover:text-emerald-700 text-sm font-semibold mt-2">
                      Official program details →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/rebates" className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-md">
              Full rebate status table <i className="ri-arrow-right-line"></i>
            </Link>
            <Link href="/blog/bc-heat-pump-rebates-abbotsford" className="inline-flex items-center justify-center gap-2 bg-white text-emerald-700 border border-emerald-200 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-100 transition-colors">
              December 2026 rebate guide
            </Link>
          </div>
        </div>
      </section>

      {/* Cost transparency */}
      <section id="heat-pump-costs" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Real Heat Pump Install Costs in Abbotsford</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Before rebates. Only subtract a rebate that matches your current fuel — up to $4,000 when replacing electric heat. Do not subtract a paused CleanBC or closed Greener Homes amount.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {costs.map((c, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="text-sm text-gray-500 mb-1">{c.label}</div>
                <div className="text-2xl font-bold text-emerald-600 mb-2">{c.range}</div>
                <div className="text-xs text-gray-500">{c.note}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 italic text-center mt-6">
            Ranges reflect typical Fraser Valley quotes in 2026. Get 2–3 comparisons — heat pump pricing varies more than furnace pricing.
          </p>
        </div>
      </section>

      {/* Decision framework */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Is a Heat Pump Right for Your Abbotsford Home?</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Heat pumps aren&apos;t universal — they&apos;re great for most Fraser Valley homes but not every one. Here&apos;s the honest checklist a good installer runs.
              </p>
              <a href={`tel:${settings.phoneRaw}`} className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-md">
                <i className="ri-phone-fill"></i>
                Talk it through: {settings.phoneNumber}
              </a>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Existing ductwork', body: 'Good ductwork → ducted central heat pump. No ducts or bad ducts → ductless mini-split. Both work in Abbotsford.' },
                { title: 'Electrical panel', body: 'Older homes with 60–100A panels often need an upgrade (+$2,000–$4,500). Factor this in.' },
                { title: 'Home efficiency', body: 'Leaky, poorly insulated homes cancel out heat pump gains. Insulate + air-seal first if the basics are missing.' },
                { title: 'Current fuel', body: 'Oil/propane/electric baseboard: dramatic savings. Natural gas: modest savings + cooling. Run the math for your exact bill.' },
                { title: 'Cooling need', body: 'If you also want AC, heat pump wins the versatility comparison — it\'s one system doing both jobs.' },
                { title: 'Rebate eligibility', body: 'Replacing electric heat can qualify for the current utility rebate. Replacing gas does not, and there is no current FortisBC gas-to-electric bonus. See the December 2026 rebate page.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 bg-white p-4 rounded-xl border border-emerald-100">
                  <i className="ri-check-line text-emerald-600 text-xl flex-shrink-0 mt-0.5"></i>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{item.title}</div>
                    <div className="text-sm text-gray-600">{item.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Heat Pump Install Service Areas</h2>
            <p className="text-lg text-gray-600">Abbotsford neighbourhoods and nearby Fraser Valley communities.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {geoData.areas.map((area) => (
              <Link key={area.slug} href={`/locations/${area.slug}`} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-all group border border-transparent hover:border-emerald-200">
                <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-emerald-700">{area.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Heat Pump FAQ (Abbotsford)</h2>
            <p className="text-lg text-gray-600">Real questions Fraser Valley homeowners ask about heat pump installs.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="text-lg font-bold text-gray-900 pr-4">{f.q}</h3>
                  <i className="ri-add-line text-2xl text-emerald-600 group-open:rotate-45 transition-transform flex-shrink-0"></i>
                </summary>
                <p className="mt-4 text-gray-700 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gradient-to-br from-emerald-700 to-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready for a Heat Pump Quote?</h2>
          <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">
            Get a real Abbotsford installer to size the system, run the rebate math, and give you honest 10-year cost — before you commit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${settings.phoneRaw}`} className="bg-white text-emerald-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-emerald-50 transition-all shadow-xl inline-flex items-center justify-center gap-3">
              <i className="ri-phone-fill text-2xl"></i>
              Call {settings.phoneNumber}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
