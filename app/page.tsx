export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded px-3 py-1 text-xs text-[#58a6ff] mb-6">
          developer-tools
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Test Stripe Webhooks<br />
          <span className="text-[#58a6ff]">Without Deploying</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Simulate Stripe webhook payloads, validate signatures, and replay events locally — no ngrok, no complex setup, no headaches.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded hover:bg-[#79b8ff] transition-colors"
          >
            Get Access — $15/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] px-8 py-3 rounded hover:border-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-left text-sm">
          <div className="text-[#8b949e] mb-2">// webhook event received</div>
          <div><span className="text-[#58a6ff]">event</span><span className="text-[#c9d1d9]">.</span><span className="text-[#79b8ff]">type</span> <span className="text-[#c9d1d9]">= </span><span className="text-[#a5d6ff]">&quot;payment_intent.succeeded&quot;</span></div>
          <div><span className="text-[#58a6ff]">event</span><span className="text-[#c9d1d9]">.</span><span className="text-[#79b8ff]">data</span><span className="text-[#c9d1d9]">.</span><span className="text-[#79b8ff]">object</span><span className="text-[#c9d1d9]">.</span><span className="text-[#79b8ff]">amount</span> <span className="text-[#c9d1d9]">= </span><span className="text-[#f0883e]">4999</span></div>
          <div className="mt-2 text-green-400">✓ Signature valid — response 200 OK in 12ms</div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-lg p-8 bg-[#161b22] max-w-sm mx-auto">
          <div className="text-[#58a6ff] text-sm font-bold mb-2">PRO</div>
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg text-[#8b949e] font-normal">/mo</span></div>
          <div className="text-[#8b949e] text-sm mb-6">Everything you need to test Stripe webhooks</div>
          <ul className="space-y-3 mb-8 text-sm">
            {[
              "Simulate all Stripe event types",
              "Signature validation & HMAC testing",
              "One-click payload replay",
              "Response inspector & diff view",
              "No ngrok or tunneling required",
              "Unlimited local environments"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] text-[#0d1117] font-bold px-6 py-3 rounded hover:bg-[#79b8ff] transition-colors"
          >
            Start Testing Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="text-white font-bold mb-2">Do I need to expose a public URL?</h3>
            <p className="text-[#8b949e] text-sm">No. The playground runs entirely in your browser and local environment. No tunneling tools like ngrok are required — just run the app and start testing.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="text-white font-bold mb-2">Which Stripe events are supported?</h3>
            <p className="text-[#8b949e] text-sm">All standard Stripe webhook event types are supported, including payment_intent, subscription, invoice, customer, and checkout events with realistic mock payloads.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="text-white font-bold mb-2">Can I replay past events?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Every event you simulate is stored locally and can be replayed with one click. You can also edit the payload before replaying to test edge cases.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} Stripe Webhook Playground. Built for developers.
      </footer>
    </main>
  );
}
