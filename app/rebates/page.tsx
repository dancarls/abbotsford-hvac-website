import { Metadata } from 'next';
import Link from 'next/link';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import LeadForm from '../../components/feature/LeadForm';
import { getSettings } from '@/lib/getSettings';

export const metadata: Metadata = {
  title: 'Abbotsford Heat Pump Rebates (Updated December 2026)',
  description:
    'Heat pump rebate status for Abbotsford homeowners as of December 5, 2026. What is open, paused, closed, or coming in 2027 — with official Canada.ca, BC Hydro, and Better Homes links.',
  alternates: { canonical: 'https://www.abbotsfordhvac.ca/rebates' },
  openGraph: {
    title: 'Abbotsford Heat Pump Rebates (Updated December 2026)',
    description:
      'Current heat pump rebate status for Abbotsford: utility rebates when replacing electric heat, a federal rebate announced for 2027, and which programs are paused or closed.',
    url: 'https://www.abbotsfordhvac.ca/rebates',
    type: 'website',
    locale: 'en_CA',
  },
};

const programs = [
  {
    name: 'BC Hydro / FortisBC (electric) heat pump rebate',
    status: 'Open',
    amount: 'Up to $4,000 whole-home, or $1,500 partial',
    notes: 'Only when replacing electric heat (such as baseboards or an electric furnace), not gas. Confirm eligibility on the BC Hydro page. BC Hydro also says a household may be able to use this rebate together with the federal National Heat Pump Rebate once that portal opens, and that combined rebates cannot exceed the pre-tax invoice.',
    href: 'https://www.bchydro.com/powersmart/residential/rebates-programs/home-renovation/renovating-heating-system.html',
    source: 'BC Hydro heat pump rebates',
  },
  {
    name: 'BC Hydro community top-up',
    status: 'Open',
    amount: 'Check eligibility with BC Hydro',
    notes: 'Some postal codes may still get a BC Hydro community top-up. Check eligibility with BC Hydro. This is separate from the $1,000 community bonus, which has ended.',
    href: 'https://www.bchydro.com/powersmart/residential/rebates-programs/home-renovation/renovating-heating-system.html',
    source: 'BC Hydro heat pump rebates',
  },
  {
    name: 'Extra $1,000 community bonus',
    status: 'Closed',
    amount: 'Ended October 31, 2026',
    notes: 'This bonus is expired. Do not add $1,000 on top of a current quote because of it.',
    href: 'https://www.bchydro.com/powersmart/residential/rebates-programs/home-renovation/renovating-heating-system.html',
    source: 'BC Hydro heat pump rebates',
  },
  {
    name: 'National Heat Pump Rebate (federal)',
    status: 'Coming 2027',
    amount: '$2,000, or up to $10,000 for income-eligible households',
    notes: 'Announced October 8, 2026. The application portal is expected in early 2027 and is not open yet. Installs on or after November 1, 2026 may qualify retroactively. No energy audit is required; the homeowner applies. Announced — details may change. Check Canada.ca.',
    href: 'https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html',
    source: 'Canada.ca — National Heat Pump Rebate',
  },
  {
    name: 'Canada Greener Homes Affordability Program (CGHAP)',
    status: 'Open',
    amount: 'Income-eligible households',
    notes: 'Available in B.C. through BC Hydro or FortisBC for income-eligible households. The federal page tells you to apply with your utility, not through a Canada-wide homeowner portal. No dollar amount is listed here.',
    href: 'https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-affordability-program.html',
    source: 'Canada.ca — CGHAP',
  },
  {
    name: 'CleanBC Better Homes (provincially funded)',
    status: 'Paused',
    amount: 'Paused as of December 1, 2026',
    notes: 'Provincially funded CleanBC Better Homes rebates are paused. BC Hydro says it is not accepting applications for rebates funded by the Province of British Columbia for invoices on or after that date. Utility-funded rebates are separate — see the open row above.',
    href: 'https://betterhomesbc.ca/',
    source: 'Better Homes BC',
  },
  {
    name: 'CleanBC Energy Savings Program',
    status: 'Paused',
    amount: 'Paused as of December 1, 2026',
    notes: 'The Energy Savings Program is paused and is not accepting new applications for invoices dated on or after December 1, 2026.',
    href: 'https://betterhomesbc.ca/learn-about-programs/energy-savings-program/energy-savings-program-requirements/',
    source: 'Better Homes BC — Energy Savings Program',
  },
  {
    name: 'Canada Greener Homes Grant',
    status: 'Closed',
    amount: 'Closed',
    notes: 'Closed. The document deadline was December 31, 2025.',
    href: 'https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative',
    source: 'Canada Greener Homes Initiative',
  },
  {
    name: 'Canada Greener Homes Loan',
    status: 'Closed',
    amount: 'Closed to new applicants',
    notes: 'Closed to new applicants in October 2025.',
    href: 'https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative',
    source: 'Canada Greener Homes Initiative',
  },
];

const faqs = [
  {
    q: 'Is the Canada Greener Homes Grant still available?',
    a: 'No. The Canada Greener Homes Grant is closed. December 31, 2025 was the deadline to submit documents. The Canada Greener Homes Loan is also closed to new applicants (October 2025). See the Canada Greener Homes Initiative page from Natural Resources Canada.',
  },
  {
    q: 'What heat pump rebate can I get in Abbotsford right now?',
    a: 'Provincially funded CleanBC Better Homes rebates and the Energy Savings Program are paused as of December 1, 2026. If you are replacing electric heat — not gas — BC Hydro and FortisBC offer up to $4,000 for a whole-home heat pump or $1,500 for a partial system. Check eligibility with BC Hydro, including whether your postal code still qualifies for a community top-up. The extra $1,000 community bonus ended October 31, 2026.',
  },
  {
    q: 'Is there a FortisBC bonus for switching from a gas furnace to a heat pump?',
    a: 'No. There is no current FortisBC gas-to-electric bonus. The utility rebate that remains is for replacing electric heat, not gas.',
  },
  {
    q: 'What is the National Heat Pump Rebate, and can I apply today?',
    a: 'The Government of Canada announced the National Heat Pump Rebate on October 8, 2026. Eligible households may receive $2,000, or up to $10,000 if they are income-eligible. The application portal is expected in early 2027 and is not open yet. Installs on or after November 1, 2026 may qualify retroactively. No energy audit is required, and the homeowner applies. The program is announced; details may change. Check Canada.ca.',
  },
  {
    q: 'Do I need an energy audit?',
    a: 'Not for the National Heat Pump Rebate. Canada.ca says no energy audit is required and the homeowner applies. Keep the invoice, the AHRI certificate, and the model and serial numbers so you can apply when the portal opens.',
  },
  {
    q: 'I heat with gas. What can I apply for?',
    a: 'The current BC Hydro and FortisBC heat pump rebate is for replacing electric heat, not a gas furnace. Income-eligible households in B.C. can ask BC Hydro or FortisBC about the Canada Greener Homes Affordability Program. The federal National Heat Pump Rebate is not open yet. Canada.ca publishes who may qualify, and those details may change — check Canada.ca before you rely on an amount.',
  },
  {
    q: 'Can rebates still stack to $6,000–$11,000?',
    a: 'No. Those stacked totals described programs that are now closed or paused, including the Canada Greener Homes Grant and provincially funded CleanBC rebates. Use the status table on this page and confirm the current amount on the official site before you sign a contract.',
  },
];

const pageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.abbotsfordhvac.ca/rebates#webpage',
      name: 'Abbotsford Heat Pump Rebates (Updated December 2026)',
      url: 'https://www.abbotsfordhvac.ca/rebates',
      dateModified: '2026-12-05',
      description:
        'Heat pump rebate status for Abbotsford homeowners as of December 5, 2026, with official program links.',
      isPartOf: { '@id': 'https://www.abbotsfordhvac.ca/#website' },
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
        { '@type': 'ListItem', position: 2, name: 'Heat Pump Rebates', item: 'https://www.abbotsfordhvac.ca/rebates' },
      ],
    },
  ],
};

const statusClass: Record<string, string> = {
  Open: 'bg-emerald-100 text-emerald-800',
  Paused: 'bg-amber-100 text-amber-900',
  Closed: 'bg-gray-200 text-gray-700',
  'Coming 2027': 'bg-blue-100 text-blue-800',
};

export default function RebatesPage() {
  const settings = getSettings();

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <Header />

      <section className="bg-emerald-900 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-emerald-200 font-semibold uppercase tracking-wider text-sm mb-3">Abbotsford & Fraser Valley</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Abbotsford Heat Pump Rebates (Updated December 2026)
          </h1>
          <p className="text-emerald-100 text-lg leading-relaxed mb-4">
            Last updated December 5, 2026. This page replaces older “up to $11,000” rebate claims. Several programs homeowners still see quoted are paused or closed. Amounts below are the ones still published by the program operators.
          </p>
          <p className="text-sm text-emerald-200">
            The federal National Heat Pump Rebate is announced. Details may change. Check{' '}
            <a className="underline font-semibold" href="https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html" target="_blank" rel="noopener noreferrer">
              Canada.ca
            </a>{' '}
            before you rely on it.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white" id="programs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Program status</h2>
          <p className="text-gray-600 mb-6 max-w-3xl">
            Status is Open, Paused, Closed, or Coming 2027. Links go to the official program page, not a third-party rebate summary.
          </p>
          <div className="overflow-x-auto border border-gray-200 rounded-2xl">
            <table className="min-w-[760px] w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Program</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Notes</th>
                  <th className="px-4 py-3 font-semibold">Official source</th>
                </tr>
              </thead>
              <tbody>
                {programs.map((program) => (
                  <tr key={program.name} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-4 font-semibold text-gray-900">{program.name}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${statusClass[program.status] || 'bg-gray-100 text-gray-700'}`}>
                        {program.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-gray-800">{program.amount}</td>
                    <td className="px-4 py-4 text-gray-600 leading-relaxed">{program.notes}</td>
                    <td className="px-4 py-4">
                      <a href={program.href} target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-semibold hover:text-emerald-800">
                        {program.source}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50" id="who-qualifies">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Who qualifies: electric heat vs gas heat</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">You heat with electricity</h3>
              <p className="text-gray-700 leading-relaxed">
                Replacing a primary electric system — baseboards or an electric furnace — is the case the current BC Hydro and FortisBC (electric) rebate is written for. Published amounts are up to $4,000 for a whole-home system or $1,500 for a partial system. Replacing an existing heat pump is not described as eligible on the BC Hydro page. Check eligibility with BC Hydro, including any community top-up for your postal code.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">You heat with gas</h3>
              <p className="text-gray-700 leading-relaxed">
                The current utility heat pump rebate does not apply to a gas furnace replacement. There is no current FortisBC gas-to-electric bonus. Income-eligible households can ask BC Hydro or FortisBC about the Canada Greener Homes Affordability Program. The federal National Heat Pump Rebate is the program to watch once the portal opens. Canada.ca lists the eligibility rules, and those details may change.
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Announcement:{' '}
            <a className="underline" href="https://www.canada.ca/en/environment-climate-change/news/2026/10/prime-minister-carney-announces-landmark-investment-to-retrofit-one-million-homes-cutting-energy-costs-and-emissions.html" target="_blank" rel="noopener noreferrer">
              Canada.ca, October 8, 2026
            </a>
            . Eligibility notes:{' '}
            <a className="underline" href="https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits/supplemental-eligibility-program-details.html" target="_blank" rel="noopener noreferrer">
              National Heat Pump Rebate supplemental details
            </a>
            .
          </p>
        </div>
      </section>

      <section className="py-14 bg-white" id="checklist">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">National Heat Pump Rebate prep checklist</h2>
          <p className="text-gray-600 mb-6">
            The portal is not open. If you install on or after November 1, 2026 and want to be ready to apply in early 2027, keep these records. The homeowner applies. No energy audit is required.
          </p>
          <ul className="space-y-3">
            {[
              'Paid invoice and proof of payment, with the installation date.',
              'AHRI certificate (the AHRI certified reference number for the system).',
              'Indoor and outdoor model numbers and serial numbers.',
              'Confirmation the install date is on or after November 1, 2026 if you are counting on retroactive eligibility. Earlier installs are not covered by that window.',
              'A copy of the eligible-product list from Canada.ca at the time you choose equipment. The list can change.',
            ].map((item) => (
              <li key={item} className="flex gap-3 bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-gray-800">
                <i className="ri-checkbox-circle-line text-emerald-600 text-xl flex-shrink-0" aria-hidden="true"></i>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-600 mt-4">
            This rebate is announced. Details may change. Check{' '}
            <a className="text-emerald-700 font-semibold underline" href="https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html" target="_blank" rel="noopener noreferrer">
              Canada.ca
            </a>{' '}
            before you treat any amount as guaranteed.
          </p>
        </div>
      </section>

      <section className="py-14 bg-gray-50" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Rebate FAQ</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white rounded-2xl border border-gray-200 p-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="font-bold text-gray-900 pr-4">{f.q}</h3>
                  <i className="ri-add-line text-xl text-emerald-600 group-open:rotate-45 transition-transform flex-shrink-0" aria-hidden="true"></i>
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Get a heat pump quote</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                A quote can price the equipment for your home. Rebate eligibility still depends on your current fuel and on the program pages linked above. We will not treat a paused or closed program as money off the invoice.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700">
                  Request a quote
                </Link>
                <a href={`tel:${settings.phoneRaw}`} className="inline-flex items-center justify-center gap-2 border border-emerald-600 text-emerald-700 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-50">
                  <i className="ri-phone-fill" aria-hidden="true"></i>
                  Call {settings.phoneNumber}
                </a>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Longer write-up:{' '}
                <Link href="/blog/bc-heat-pump-rebates-abbotsford" className="text-emerald-700 font-semibold hover:underline">
                  Abbotsford heat pump rebate guide
                </Link>
                . Install page:{' '}
                <Link href="/services/heat-pump-abbotsford" className="text-emerald-700 font-semibold hover:underline">
                  heat pump installation in Abbotsford
                </Link>
                .
              </p>
            </div>
            <LeadForm source="rebates-page" heading="Request a callback" subheading="Tell us whether you heat with electricity or gas. We'll call you back about the install, not a closed rebate." />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
