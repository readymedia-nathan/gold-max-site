import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      {/* Hero */}
      <section className="relative h-[90vh] min-h-[640px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury residence at dusk"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        </div>

        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-between px-6 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-32">
          <div className="flex items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-[0.2em] text-zinc-400">
                GOLDMAX COLLECTION
              </p>
              <p className="text-sm text-zinc-400">
                Curated prestige property. Exclusively represented.
              </p>
            </div>
            <div className="hidden text-right sm:block">
              <p className="text-xs font-medium text-zinc-400">
                Private Inspections By Appointment
              </p>
              <p className="text-sm font-semibold text-zinc-100">
                +61 000 000 000
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end">
            <div className="space-y-8">
              <h1 className="max-w-2xl text-4xl font-light tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
                Elevated living.{" "}
                <span className="font-semibold">
                  Every detail, meticulously considered.
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                A limited release of luxury residences crafted for discerning
                buyers. Expansive views, refined finishes, and a lifestyle that
                feels effortlessly exclusive.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center rounded-full bg-zinc-50 px-8 py-3 text-sm font-medium text-zinc-950 transition hover:bg-white hover:-translate-y-0.5"
                >
                  Request private viewing
                </a>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-600/70 px-6 py-3 text-sm font-medium text-zinc-100 transition hover:border-zinc-300/80"
                >
                  Download brochure
                </button>
              </div>
              <div className="flex flex-wrap gap-6 text-xs text-zinc-400">
                <div>
                  <p className="font-semibold text-zinc-200">
                    Harbourfront Position
                  </p>
                  <p>Panoramic city and water vistas</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-200">3–4 Bedroom</p>
                  <p>Expansive open-plan living</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-200">Completion 2026</p>
                  <p>Now accepting expressions of interest</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 rounded-3xl bg-black/40 p-6 backdrop-blur-md ring-1 ring-white/5">
              <p className="text-xs font-semibold tracking-[0.18em] text-zinc-400">
                RESIDENCE HIGHLIGHTS
              </p>
              <dl className="grid grid-cols-2 gap-6 text-sm text-zinc-200">
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Bedrooms
                  </dt>
                  <dd className="mt-1 text-lg font-semibold">3–4</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Internal
                  </dt>
                  <dd className="mt-1 text-lg font-semibold">Up to 215 m²</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Parking
                  </dt>
                  <dd className="mt-1 text-lg font-semibold">
                    Private double + storage
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Price guide
                  </dt>
                  <dd className="mt-1 text-lg font-semibold">
                    Upon request
                  </dd>
                </div>
              </dl>
              <p className="text-xs text-zinc-500">
                Enquire now for full residence schedule, floorplans and pricing
                details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500">
                FEATURES
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Crafted for a life well considered.
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Every residence is a study in proportion, light and materiality —
              from the entry sequence to the private terraces.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-full bg-zinc-900/80 ring-1 ring-zinc-700/70" />
              <h3 className="text-sm font-semibold text-zinc-50">
                Architectural presence
              </h3>
              <p className="text-sm text-zinc-400">
                A refined facade of stone, glass and metalwork delivers a
                timeless street presence and generous entry experience.
              </p>
            </div>
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-full bg-zinc-900/80 ring-1 ring-zinc-700/70" />
              <h3 className="text-sm font-semibold text-zinc-50">
                Resort-style amenities
              </h3>
              <p className="text-sm text-zinc-400">
                Hotel-inspired lobby, residents&apos; lounge, pool, wellness
                studio and landscaped rooftop entertaining terraces.
              </p>
            </div>
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-full bg-zinc-900/80 ring-1 ring-zinc-700/70" />
              <h3 className="text-sm font-semibold text-zinc-50">
                Considered interiors
              </h3>
              <p className="text-sm text-zinc-400">
                Bespoke joinery, European appliances and layered lighting create
                a calm, gallery-like backdrop for daily life.
              </p>
            </div>
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-full bg-zinc-900/80 ring-1 ring-zinc-700/70" />
              <h3 className="text-sm font-semibold text-zinc-50">
                Seamless indoor–outdoor flow
              </h3>
              <p className="text-sm text-zinc-400">
                Expansive glazing and wide sliders open living spaces to
                generous terraces and balconies.
              </p>
            </div>
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-full bg-zinc-900/80 ring-1 ring-zinc-700/70" />
              <h3 className="text-sm font-semibold text-zinc-50">
                Security and privacy
              </h3>
              <p className="text-sm text-zinc-400">
                Secure lift access, video intercom, concierge-style services and
                private resident-only facilities.
              </p>
            </div>
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-full bg-zinc-900/80 ring-1 ring-zinc-700/70" />
              <h3 className="text-sm font-semibold text-zinc-50">
                Connected lifestyle
              </h3>
              <p className="text-sm text-zinc-400">
                Moments to dining, retail and transport, while feeling
                serenely removed from the everyday.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Trust */}
      <section className="border-y border-zinc-800 bg-zinc-950 py-20 sm:py-24">
        <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 sm:px-8 lg:flex-row lg:px-12">
          <div className="flex-1 space-y-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500">
              ABOUT
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Represented by a trusted prestige specialist.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              GoldMax partners with leading architectural and development teams
              to bring a curated portfolio of premium residences to market. Our
              approach is discreet, detail-oriented and tailored to the needs of
              high-net-worth buyers.
            </p>
            <p className="text-sm leading-relaxed text-zinc-400">
              From initial enquiry through to settlement, every touchpoint is
              carefully managed to ensure a considered and confidential
              experience.
            </p>

            <div className="mt-4 flex flex-wrap gap-8 text-sm text-zinc-300">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Years specialising
                </p>
                <p className="mt-2 text-lg font-semibold">15+</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Prestige sales
                </p>
                <p className="mt-2 text-lg font-semibold">$1B+ transacted</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Average campaign length
                </p>
                <p className="mt-2 text-lg font-semibold">28 days</p>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-6 lg:pl-8">
            <div className="overflow-hidden rounded-3xl bg-zinc-900/60 ring-1 ring-zinc-800">
              <div className="relative h-56 w-full sm:h-64">
                <Image
                  src="https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=1200&q=80"
                  alt="Agent meeting in a refined interior"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="space-y-4 px-6 pb-6 pt-5">
                <p className="text-sm font-medium text-zinc-50">
                  “We partner with a small number of clients at any one time, to
                  ensure each residence is positioned with the care it deserves.”
                </p>
                <div className="text-xs text-zinc-400">
                  <p className="font-semibold text-zinc-200">
                    Principal, GoldMax Prestige
                  </p>
                  <p>Licensed Real Estate Agent</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 text-xs text-zinc-400 sm:grid-cols-3">
              <div>
                <p className="font-semibold text-zinc-200">Off-market access</p>
                <p className="mt-1">
                  Discreet campaigns and private introductions.
                </p>
              </div>
              <div>
                <p className="font-semibold text-zinc-200">End-to-end service</p>
                <p className="mt-1">
                  From styling to settlement coordination.
                </p>
              </div>
              <div>
                <p className="font-semibold text-zinc-200">
                  International reach
                </p>
                <p className="mt-1">
                  Qualified local and offshore buyer network.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Enquiry */}
      <section
        id="enquiry"
        className="bg-zinc-950 pb-24 pt-20 sm:pb-28 sm:pt-24"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500">
              ENQUIRY
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Request a private viewing or information pack.
            </h2>
            <p className="text-sm text-zinc-400">
              Share a few details and our team will be in touch to arrange a
              confidential discussion around your requirements.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
            <form className="space-y-6 rounded-3xl bg-black/40 p-6 backdrop-blur-md ring-1 ring-white/5 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="firstName"
                    className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400"
                  >
                    First name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    className="w-full rounded-none border-b border-zinc-700 bg-transparent px-0 py-2 text-sm text-zinc-50 outline-none placeholder:text-zinc-500 focus:border-zinc-300"
                    placeholder="Alex"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="lastName"
                    className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400"
                  >
                    Last name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    className="w-full rounded-none border-b border-zinc-700 bg-transparent px-0 py-2 text-sm text-zinc-50 outline-none placeholder:text-zinc-500 focus:border-zinc-300"
                    placeholder="Gold"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="w-full rounded-none border-b border-zinc-700 bg-transparent px-0 py-2 text-sm text-zinc-50 outline-none placeholder:text-zinc-500 focus:border-zinc-300"
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="w-full rounded-none border-b border-zinc-700 bg-transparent px-0 py-2 text-sm text-zinc-50 outline-none placeholder:text-zinc-500 focus:border-zinc-300"
                  placeholder="+61 ..."
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="interest"
                    className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400"
                  >
                    Primary interest
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    className="w-full rounded-none border-b border-zinc-700 bg-transparent px-0 py-2 text-sm text-zinc-50 outline-none focus:border-zinc-300"
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-zinc-900">
                      Select an option
                    </option>
                    <option value="private" className="bg-zinc-900">
                      Private viewing
                    </option>
                    <option value="brochure" className="bg-zinc-900">
                      Information pack
                    </option>
                    <option value="video" className="bg-zinc-900">
                      Video walkthrough
                    </option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="timeframe"
                    className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400"
                  >
                    Timeframe
                  </label>
                  <select
                    id="timeframe"
                    name="timeframe"
                    className="w-full rounded-none border-b border-zinc-700 bg-transparent px-0 py-2 text-sm text-zinc-50 outline-none focus:border-zinc-300"
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-zinc-900">
                      Select timeframe
                    </option>
                    <option value="0-3" className="bg-zinc-900">
                      0–3 months
                    </option>
                    <option value="3-6" className="bg-zinc-900">
                      3–6 months
                    </option>
                    <option value="6-12" className="bg-zinc-900">
                      6–12 months
                    </option>
                    <option value="12+" className="bg-zinc-900">
                      12+ months
                    </option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400"
                >
                  Additional details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full resize-none rounded-none border-b border-zinc-700 bg-transparent px-0 py-2 text-sm text-zinc-50 outline-none placeholder:text-zinc-500 focus:border-zinc-300"
                  placeholder="Share any preferences, ideal inspection times or specific questions you may have."
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-zinc-50 px-8 py-3 text-sm font-medium text-zinc-950 transition hover:bg-white hover:-translate-y-0.5"
                >
                  Submit enquiry
                </button>
                <p className="max-w-xs text-[11px] leading-relaxed text-zinc-500">
                  By submitting, you agree to be contacted about this and
                  related prestige opportunities. Your details are handled
                  confidentially.
                </p>
              </div>
            </form>

            <div className="space-y-8 text-sm text-zinc-300 lg:pl-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  CONTACT
                </p>
                <p className="mt-4 text-sm text-zinc-400">
                  Prefer to speak directly? Reach out to arrange a confidential
                  discussion.
                </p>
              </div>
              <div className="space-y-3 text-sm">
                <p className="font-medium text-zinc-100">
                  Principal, GoldMax Prestige
                </p>
                <p className="text-zinc-300">Licensed Real Estate Agent</p>
                <p className="text-zinc-300">+61 000 000 000</p>
                <p className="text-zinc-300">prestige@goldmax.com</p>
              </div>
              <div className="space-y-2 text-xs text-zinc-500">
                <p>GoldMax Prestige Real Estate</p>
                <p>Level 10, 100 Example Street</p>
                <p>Sydney NSW 2000</p>
                <p>Australia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-black py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="text-zinc-400">
            © {new Date().getFullYear()} GoldMax Prestige. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <p>Privacy Policy</p>
            <p>Terms &amp; Conditions</p>
            <p>Disclaimer</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
