import Button from '@/components/ui/Button';

export default function CTASection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 rounded-3xl p-10 md:p-16 text-center">
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-primary-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
              <span className="text-accent-300 text-sm">🇮🇳</span>
              <span className="text-white/90 text-sm font-medium">Limited Time — Courses up to 70% off</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
              Start Your AI Journey Today
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Join 1.2 lakh+ Indians who chose Medhify to upskill. Get your first course free. No credit card needed.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button variant="accent" size="xl" href="/courses">
                🎯 Start Learning Free
              </Button>
              <Button
                variant="outline"
                size="xl"
                href="/pricing"
                className="border-white/40 text-white hover:bg-white/10"
              >
                View Pricing Plans
              </Button>
            </div>

            <p className="mt-6 text-sm text-white/50">
              ✓ No credit card required &nbsp;·&nbsp; ✓ Cancel anytime &nbsp;·&nbsp; ✓ 7-day money back guarantee
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
