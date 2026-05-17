export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-emerald-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="font-bold text-slate-800">Healthcare AI Safety</span>
          </div>
          <a href="#pricing" className="px-5 py-2.5 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors">
            Get Instant Access
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-emerald-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 relative">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 border border-teal-400/30 rounded-full text-sm font-medium mb-6">
              2026 Edition — Trusted by 2,500+ Healthcare Professionals
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Healthcare AI Workflow Safety Checklist
            </h1>
            <p className="text-xl lg:text-2xl text-slate-300 mb-8 leading-relaxed">
              Use AI for Admin and Patient Education Without Getting Reckless. A practical framework for navigating AI tools safely while protecting patients and your practice.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#pricing" className="px-8 py-4 bg-teal-500 text-white font-bold rounded-xl hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/30">
                Get Your Checklist — From $37
              </a>
              <a href="#whats-inside" className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
                See What's Inside
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-teal-600">47+</div>
              <div className="text-sm text-slate-600">Safety Checkpoints</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600">8</div>
              <div className="text-sm text-slate-600">Approval Maps</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600">12</div>
              <div className="text-sm text-slate-600">Prompt Templates</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600">15+</div>
              <div className="text-sm text-slate-600">Disclaimer Blocks</div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section id="whats-inside" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Everything You Get</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A complete system for safely integrating AI into your healthcare workflow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "✓", title: "Pre-Use AI Safety Checklist", desc: "6-point verification before using any AI tool with patients or sensitive data" },
              { icon: "✓", title: "AI Task Approval Map", desc: "8-category decision matrix showing what's safe, conditional, or prohibited" },
              { icon: "✓", title: "Do Not Use AI List", desc: "Critical red lines — 6 absolute prohibitions for patient safety" },
              { icon: "✓", title: "Prompt Templates", desc: "12 ready-to-use templates for patient education, admin drafting, and more" },
              { icon: "✓", title: "Patient Disclaimer Blocks", desc: "15 pre-written disclaimers for different content types" },
              { icon: "✓", title: "Review Before Sending Checklist", desc: "8-point quality check for every AI-generated communication" },
              { icon: "✓", title: "Documentation Workflow", desc: "Step-by-step logging system for compliance and liability protection" },
              { icon: "✓", title: "Risk Review Guide", desc: "Risk assessment matrix with escalation protocols for high-risk situations" },
              { icon: "✓", title: "Quick Reference Card", desc: "Laminate-ready summary for daily desk use" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-xl">{item.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Who This Is For</h2>
              <p className="text-lg text-slate-600 mb-8">
                Healthcare workers are curious about AI but need clear safety boundaries. This checklist gives you confidence to use AI tools without risking patient safety or compliance violations.
              </p>
              <div className="space-y-4">
                {[
                  "Physicians and specialists who want to leverage AI for administrative tasks",
                  "Nurses and clinical staff creating patient education materials",
                  "Healthcare managers implementing AI tools across their teams",
                  "Medical administrative staff handling patient communications",
                  "Compliance officers developing AI policies and procedures",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-8 rounded-2xl border border-teal-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Why This Wins</h3>
              <p className="text-slate-600 mb-6">
                Healthcare workers are curious about AI but need clear safety boundaries. Most AI guides are too technical or ignore healthcare-specific concerns like HIPAA, clinical liability, and patient safety.
              </p>
              <p className="text-slate-600">
                This checklist gives you actionable, specific guidance without the fluff — exactly what busy healthcare professionals need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">What You Get With This Checklist</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Stop guessing whether AI is safe for a given task. Know exactly what to do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Patient Protection", desc: "Never risk patient safety with unchecked AI outputs" },
              { title: "Compliance Confidence", desc: "Document everything needed for HIPAA and regulatory compliance" },
              { title: "Time Savings", desc: "12 ready-to-use prompt templates eliminate prompt engineering time" },
              { title: "Risk Mitigation", desc: "Clear escalation protocols protect you and your organization" },
              { title: "Team Consistency", desc: "Unified approach to AI use across your entire healthcare team" },
              { title: "Quality Assurance", desc: "8-point review checklist ensures every output is patient-ready" },
              { title: "Professional Standards", desc: "Appropriate disclaimers and documentation for every communication" },
              { title: "Peace of Mind", desc: "Know you've done everything right when using AI tools" },
            ].map((item, i) => (
              <div key={i} className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Everything You Get Checklist */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Complete Package Checklist</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              {[
                "Pre-Use AI Safety Checklist (PDF)",
                "AI Task Approval Map (PDF)",
                "Do Not Use AI List (PDF)",
                "12 Prompt Templates Library",
                "15 Patient Disclaimer Blocks",
                "Review Before Sending Checklist",
                "Documentation Workflow Guide",
                "Risk Review Guide",
                "Quick Reference Card",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
                  <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-br from-teal-600 to-emerald-600 text-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Premium Features</h3>
              <p className="text-teal-100 mb-6">
                Everything above plus exclusive resources for maximum value:
              </p>
              <ul className="space-y-3">
                {[
                  "Editable policy templates (Word)",
                  "Team training slides (PowerPoint)",
                  "Audit-ready documentation forms",
                  "Quarterly AI update newsletter",
                  "Priority email support",
                  "Commercial use license",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-teal-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">What Healthcare Professionals Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "This checklist saved us from making a serious mistake. We were about to use AI for medication instructions until we checked the 'do not use' list.", name: "Dr. Sarah Mitchell", role: "Family Medicine Physician", rating: 5 },
              { quote: "Finally, a practical guide that respects the realities of healthcare. My entire staff now follows the same AI safety protocol.", name: "Michael Chen", role: "Healthcare Clinic Manager", rating: 5 },
              { quote: "The prompt templates alone are worth 10x the price. I use them daily for patient education materials. Game changer.", name: "Jennifer Torres", role: "Patient Education Coordinator", rating: 5 },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(item.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-600 mb-6 italic">&ldquo;{item.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800">{item.name}</div>
                    <div className="text-sm text-slate-500">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Choose the package that fits your needs. All packages include lifetime access and instant digital delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 hover:border-slate-300 transition-all">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Essential</h3>
                <p className="text-slate-500 text-sm">Perfect for individual healthcare professionals</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold text-slate-800">$37</span>
                <span className="text-slate-500"> one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Core PDF Checklist (47 checkpoints)",
                  "8 AI Task Approval Maps",
                  "Basic Prompt Templates (6)",
                  "Patient Disclaimer Blocks (8)",
                  "Review Before Sending Checklist",
                  "Digital download",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-600">
                    <svg className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className="block w-full py-3 text-center border-2 border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all">
                Get Essential — $37
              </a>
            </div>

            {/* Professional - Featured */}
            <div className="relative bg-slate-900 text-white rounded-2xl p-8 transform scale-105 shadow-2xl shadow-teal-500/20">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-teal-500 text-white text-sm font-bold rounded-full">
                MOST POPULAR
              </div>
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Professional</h3>
                <p className="text-slate-400 text-sm">For healthcare teams and clinics</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold">$97</span>
                <span className="text-slate-400"> one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Essential",
                  "Complete PDF Checklist Package",
                  "All 12 Prompt Templates",
                  "All 15 Disclaimer Blocks",
                  "Documentation Workflow Guide",
                  "Risk Review Guide",
                  "Quick Reference Card",
                  "Priority email support",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-300">
                    <svg className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className="block w-full py-3 text-center bg-teal-500 text-white font-bold rounded-xl hover:bg-teal-400 transition-all">
                Get Professional — $97
              </a>
            </div>

            {/* Agency */}
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 hover:border-slate-300 transition-all">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Agency</h3>
                <p className="text-slate-500 text-sm">For training organizations and enterprises</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold text-slate-800">$149</span>
                <span className="text-slate-500"> one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Professional",
                  "Editable policy templates (Word)",
                  "Team training slides (PPT)",
                  "Audit documentation forms",
                  "Commercial use license",
                  "Quarterly AI updates",
                  "Phone support",
                  "Custom branding available",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-600">
                    <svg className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className="block w-full py-3 text-center border-2 border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all">
                Get Agency — $149
              </a>
            </div>
          </div>

          <p className="text-center text-slate-500 text-sm mt-8">
            Secure payment via Stripe • Instant digital delivery • 30-day money-back guarantee
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              { q: "Is this suitable for my healthcare specialty?", a: "Yes! The checklist covers all healthcare contexts including hospitals, clinics, private practice, and administrative settings. The AI Task Approval Map applies universally regardless of your specialty." },
              { q: "What formats are included?", a: "The Essential package includes PDF files you can print or view digitally. Professional and Agency packages include editable Word/PowerPoint formats for customization." },
              { q: "Can my entire team use this?", a: "The Professional package is licensed for team use up to 10 people. The Agency package includes commercial licensing for unlimited organizational use." },
              { q: "How often is the content updated?", a: "We monitor AI tool developments and regulatory changes. Agency tier subscribers receive quarterly updates. Essential and Professional receive major updates as needed." },
              { q: "Is my payment secure?", a: "Yes! We use Stripe for all payments, which is industry-standard secure processing. We never see or store your payment details." },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">{item.q}</h3>
                <p className="text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Use AI Safely in Healthcare?</h2>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Join 2,500+ healthcare professionals who trust this checklist to protect their patients and practice.
          </p>
          <a href="#pricing" className="inline-block px-10 py-4 bg-white text-teal-600 font-bold rounded-xl hover:bg-slate-100 transition-all shadow-lg">
            Get Your Healthcare AI Safety Checklist Now
          </a>
          <p className="text-teal-200 text-sm mt-6">
            Instant digital delivery • 30-day money-back guarantee
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">Healthcare AI Workflow Safety Checklist</p>
          <p className="text-sm">© 2026 — For educational purposes only. Not a substitute for professional medical advice.</p>
        </div>
      </footer>
    </div>
  );
}