import {useEffect, useState} from 'react';
import {Check, Copy, Printer, ArrowUp} from 'lucide-react';

interface PolicySection {
  id: string;
  number: string;
  title: string;
}

const POLICY_SECTIONS: PolicySection[] = [
  {id: 'information-collected', number: '01', title: 'Information We Collect'},
  {id: 'how-we-use', number: '02', title: 'How We Use Your Information'},
  {id: 'sharing-partners', number: '03', title: 'Sharing & Third-Party Partners'},
  {id: 'cookies-storage', number: '04', title: 'Cookies & Local Storage'},
  {id: 'retention-security', number: '05', title: 'Data Retention & Security'},
  {id: 'your-rights', number: '06', title: 'Your Privacy Rights'},
  {id: 'childrens-privacy', number: '07', title: "Children's Privacy"},
  {id: 'contact', number: '08', title: 'Updates & Contact Us'},
];

const RETENTION_SCHEDULE = [
  {
    category: 'Account & Saved Addresses',
    purpose: 'Faster checkout, saved baskets, and order history',
    duration: 'Until account deletion',
  },
  {
    category: 'Grocery Orders & Invoices',
    purpose: 'Refunds, tax compliance, and digital receipts',
    duration: '7 years',
  },
  {
    category: 'Delivery Location & Rider Logs',
    purpose: 'Doorstep routing and delivery verification',
    duration: '30 days',
  },
  {
    category: 'Support Claims & Item Photos',
    purpose: 'Resolving missing or damaged grocery items',
    duration: '12 months',
  },
];

const CONTACT_EMAIL = 'privacy@opmart.com';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>(POLICY_SECTIONS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const elements = POLICY_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div id="top" className="min-h-screen bg-white text-zinc-900 flex flex-col">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-900 rounded-sm"
          >
            OP Mart
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#overview"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Overview
            </a>
            <a
              href="#information-collected"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Data Collected
            </a>
            <a
              href="#your-rights"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Your Rights
            </a>
            <a
              href="#contact"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-emerald-900 hover:bg-emerald-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-900 focus-visible:ring-offset-2"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Policy</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12 lg:py-16">
        {/* Document Header / Overview */}
        <section id="overview" className="pb-12 border-b border-zinc-200">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-zinc-500 mb-4">
            <span>OP Mart Express Grocery App</span>
            <span aria-hidden="true">·</span>
            <span>Effective December 2, 2026</span>
            <span aria-hidden="true">·</span>
            <span>Last Updated December 2, 2026</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-950 text-balance max-w-2xl">
            Privacy Policy
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-600 max-w-2xl">
            OP Mart is an instant grocery and daily essentials delivery app. This policy explains in
            plain language what personal and location information we collect when you order groceries,
            how we use it to pack and deliver from nearby stores, and how you control your data.
          </p>

          {/* Key Commitments Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-stone-50 border border-zinc-200 rounded-lg">
              <h2 className="text-sm font-semibold text-zinc-950">Delivery &amp; Order Essentials</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                We collect your phone number, saved addresses, and map pin strictly to route
                fresh groceries from the nearest OP Mart store to your door.
              </p>
            </div>
            <div className="p-5 bg-stone-50 border border-zinc-200 rounded-lg">
              <h2 className="text-sm font-semibold text-zinc-950">No Selling of Data</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                OP Mart never sells or rents your household grocery list, purchase history, or
                contact details to third-party data brokers.
              </p>
            </div>
            <div className="p-5 bg-stone-50 border border-zinc-200 rounded-lg">
              <h2 className="text-sm font-semibold text-zinc-950">Full Control</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                You can revoke location permissions, update saved addresses, or request full
                account deletion at any time.
              </p>
            </div>
          </div>
        </section>

        {/* Two-Column Asymmetric Reading Layout */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24">
            <p className="text-xs font-semibold tracking-wider uppercase text-zinc-500 mb-4">
              Contents
            </p>
            <nav aria-label="Policy table of contents">
              <ul className="space-y-1 border-t border-zinc-200 pt-3">
                {POLICY_SECTIONS.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`flex items-baseline gap-3 py-2 px-3 rounded-md text-sm transition-colors ${
                          isActive
                            ? 'bg-stone-100 text-emerald-950 font-semibold'
                            : 'text-zinc-600 hover:text-zinc-950 hover:bg-stone-50'
                        }`}
                      >
                        <span className="text-xs font-mono tabular-nums text-zinc-400">
                          {section.number}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Right Main Reading Column */}
          <div className="lg:col-span-8 max-w-[68ch] space-y-12">
            {/* Section 01 */}
            <section id="information-collected" className="scroll-mt-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-950 tracking-tight">
                01. Information We Collect
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                When you browse OP Mart, pin your delivery location, or place a grocery order, we
                collect only the information needed for fast, accurate doorstep delivery:
              </p>
              <dl className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
                <div className="py-4">
                  <dt className="text-sm font-semibold text-zinc-950">
                    Account &amp; Delivery Address Details
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-zinc-600">
                    Your name, mobile phone number (for OTP sign-in and delivery calls), email
                    address, and saved addresses including house/flat number, landmark, and gate
                    instructions.
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-sm font-semibold text-zinc-950">
                    Location &amp; Store Availability Data
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-zinc-600">
                    GPS coordinates or manually pinned map locations used to check real-time
                    product availability at your nearest OP Mart store and guide our delivery rider
                    to your doorstep.
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-sm font-semibold text-zinc-950">
                    Grocery Basket &amp; Payment Information
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-zinc-600">
                    Items ordered (such as fresh produce, dairy, beverages, and household supplies),
                    order totals, and replacement or refund claims. Card, UPI, and wallet
                    credentials are processed directly by PCI-DSS compliant payment partners and
                    are never stored on OP Mart servers.
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-sm font-semibold text-zinc-950">
                    Device &amp; App Diagnostics
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-zinc-600">
                    Device model, operating system, app version, and crash logs used solely to keep
                    checkout fast and fix technical issues.
                  </dd>
                </div>
              </dl>
            </section>

            <hr className="border-zinc-200" />

            {/* Section 02 */}
            <section id="how-we-use" className="scroll-mt-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-950 tracking-tight">
                02. How We Use Your Information
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                OP Mart uses your information strictly to run our express grocery service:
              </p>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-zinc-700 list-disc pl-5">
                <li>
                  <strong className="font-semibold text-zinc-900">
                    Instant picking &amp; delivery:
                  </strong>{' '}
                  Routing your order to the nearest fulfillment store, packing groceries, dispatching
                  a delivery partner, and showing live delivery progress.
                </li>
                <li>
                  <strong className="font-semibold text-zinc-900">
                    Customer support &amp; quality resolution:
                  </strong>{' '}
                  Handling missing items, damaged produce reports, instant replacements, and wallet
                  or bank refunds.
                </li>
                <li>
                  <strong className="font-semibold text-zinc-900">
                    Account security &amp; fraud prevention:
                  </strong>{' '}
                  Verifying phone OTP logins, preventing unauthorized payments, and stopping
                  abusive or automated ordering.
                </li>
                <li>
                  <strong className="font-semibold text-zinc-900">
                    Quick reordering &amp; optional alerts:
                  </strong>{' '}
                  Surfacing your frequently purchased staples for faster checkout, and sending
                  restock or promotional notifications only if you opt in.
                </li>
              </ul>
            </section>

            <hr className="border-zinc-200" />

            {/* Section 03 */}
            <section id="sharing-partners" className="scroll-mt-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-950 tracking-tight">
                03. Sharing &amp; Third-Party Partners
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                We do not sell, rent, or trade your personal information. We share only the minimum
                details needed with trusted partners who help deliver your groceries:
              </p>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-zinc-700 list-disc pl-5">
                <li>
                  <strong className="font-semibold text-zinc-900">Delivery partners:</strong>{' '}
                  Assigned riders receive your first name, delivery address, map pin, and a
                  temporary or masked contact option only while fulfilling your active order.
                </li>
                <li>
                  <strong className="font-semibold text-zinc-900">Payment gateways:</strong> To
                  securely authorize UPI, debit/credit card, or wallet payments at checkout.
                </li>
                <li>
                  <strong className="font-semibold text-zinc-900">
                    Messaging &amp; map infrastructure:
                  </strong>{' '}
                  To deliver login OTP codes, order alerts, and accurate neighborhood address
                  lookup.
                </li>
                <li>
                  <strong className="font-semibold text-zinc-900">Legal compliance:</strong> When
                  required to comply with applicable laws, food safety regulations, or valid legal
                  requests.
                </li>
              </ul>
            </section>

            <hr className="border-zinc-200" />

            {/* Section 04 */}
            <section id="cookies-storage" className="scroll-mt-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-950 tracking-tight">
                04. Cookies &amp; Local Storage
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                OP Mart uses essential cookies, local app storage, and device permissions to keep
                your grocery cart saved, remember your selected delivery neighborhood, and keep you
                signed in between visits.
              </p>
              <p className="mt-3 text-base leading-relaxed text-zinc-700">
                Permissions such as GPS location (for dropping a delivery pin) or camera access (if
                you upload a photo of a damaged item in support) are always optional. You can
                disable cookies or revoke app permissions anytime in your device or browser
                settings, though manual address entry will be required if location access is off.
              </p>
            </section>

            <hr className="border-zinc-200" />

            {/* Section 05 */}
            <section id="retention-security" className="scroll-mt-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-950 tracking-tight">
                05. Data Retention &amp; Security
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                We retain your data only for as long as needed to deliver orders, support returns,
                and meet tax or regulatory obligations. All communication between the OP Mart app and
                our servers is encrypted via HTTPS/TLS with strict role-based access controls.
              </p>

              <div className="mt-6 overflow-x-auto border border-zinc-200 rounded-lg">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-stone-50 border-b border-zinc-200 text-zinc-700">
                      <th scope="col" className="py-3 px-4 font-semibold">
                        Data Category
                      </th>
                      <th scope="col" className="py-3 px-4 font-semibold">
                        Reason Retained
                      </th>
                      <th scope="col" className="py-3 px-4 font-semibold whitespace-nowrap">
                        Retention Period
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {RETENTION_SCHEDULE.map((row) => (
                      <tr key={row.category} className="bg-white">
                        <td className="py-3 px-4 font-medium text-zinc-900">{row.category}</td>
                        <td className="py-3 px-4 text-zinc-600">{row.purpose}</td>
                        <td className="py-3 px-4 text-zinc-800 font-medium tabular-nums whitespace-nowrap">
                          {row.duration}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <hr className="border-zinc-200" />

            {/* Section 06 */}
            <section id="your-rights" className="scroll-mt-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-950 tracking-tight">
                06. Your Privacy Rights
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                Depending on applicable privacy laws in your region, you have the right to:
              </p>
              <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-zinc-700 list-disc pl-5">
                <li>Request a copy of the personal data and order history OP Mart holds.</li>
                <li>Update or remove saved delivery addresses, phone numbers, and profile details.</li>
                <li>
                  Request permanent deletion of your OP Mart account, subject to mandatory invoice
                  and tax retention rules.
                </li>
                <li>
                  Opt out of promotional push notifications, SMS, or emails without affecting live
                  order delivery alerts.
                </li>
              </ul>
            </section>

            <hr className="border-zinc-200" />

            {/* Section 07 */}
            <section id="childrens-privacy" className="scroll-mt-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-950 tracking-tight">
                07. Children&apos;s Privacy
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                OP Mart is intended for adult shoppers and household grocery ordering, and we do not
                knowingly collect personal information from children under 13 (or the minimum legal
                age in your region). If you believe a child has created an account or submitted
                personal details, please contact us so we can delete it promptly.
              </p>
            </section>

            <hr className="border-zinc-200" />

            {/* Section 08 */}
            <section id="contact" className="scroll-mt-24">
              <h2 className="font-serif text-2xl font-semibold text-zinc-950 tracking-tight">
                08. Updates &amp; Contact Us
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                We may update this Privacy Policy when we introduce new services or when legal
                requirements change. Any updates will appear on this page with a revised effective
                date at the top.
              </p>

              <div className="mt-6 p-6 bg-stone-50 border border-zinc-200 rounded-lg">
                <h3 className="text-base font-semibold text-zinc-950">OP Mart Privacy Team</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  For privacy inquiries, data access requests, or deletion requests, reach out to us
                  directly:
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=OP%20Mart%20Privacy%20Inquiry`}
                    className="inline-flex items-center px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-emerald-900 hover:bg-emerald-950 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Email {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-zinc-800 bg-white border border-zinc-300 hover:bg-zinc-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-stone-50/70">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-zinc-600">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-zinc-900">OP Mart</span>
            <span aria-hidden="true">·</span>
            <span>&copy; 2026 OP Mart. All rights reserved.</span>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer py-1"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
