import { AuthButton } from "@/components/auth-button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { CTAButton } from "@/components/cta-button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-background">
      <div className="w-full flex flex-col">
        {/* Navigation */}
        <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16">
          <div className="w-full max-w-6xl flex justify-between items-center p-3 px-5">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Dashboards
            </Link>
            <div className="flex items-center gap-4">
              <ThemeSwitcher />
              <AuthButton />
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="w-full flex justify-center flex-1">
          <div className="w-full max-w-6xl flex flex-col items-center px-5 py-24 gap-12">
            {/* Main Headline */}
            <div className="flex flex-col items-center text-center gap-6 max-w-3xl">
              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
                Manage Your Business
                <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Effortlessly
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                A comprehensive dashboard platform to manage customers, inventory, and orders all in one place. Gain insights, make data-driven decisions, and scale your business faster.
              </p>
            </div>

            {/* CTA Button */}
            <CTAButton />

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full">
              <div className="flex flex-col gap-3 p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 transition-colors">
                <div className="text-3xl">📊</div>
                <h3 className="font-semibold text-lg">Analytics Dashboard</h3>
                <p className="text-sm text-muted-foreground">
                  Real-time insights into your business performance with interactive charts and reports.
                </p>
              </div>

              <div className="flex flex-col gap-3 p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 transition-colors">
                <div className="text-3xl">👥</div>
                <h3 className="font-semibold text-lg">Customer Management</h3>
                <p className="text-sm text-muted-foreground">
                  Organize and track all your customers in one centralized location with detailed profiles.
                </p>
              </div>

              <div className="flex flex-col gap-3 p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 transition-colors">
                <div className="text-3xl">📦</div>
                <h3 className="font-semibold text-lg">Inventory Control</h3>
                <p className="text-sm text-muted-foreground">
                  Track stock levels, manage products, and never run out of inventory again.
                </p>
              </div>

              <div className="flex flex-col gap-3 p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 transition-colors">
                <div className="text-3xl">🛒</div>
                <h3 className="font-semibold text-lg">Order Management</h3>
                <p className="text-sm text-muted-foreground">
                  Process and track orders seamlessly from creation to delivery.
                </p>
              </div>

              <div className="flex flex-col gap-3 p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 transition-colors">
                <div className="text-3xl">🔒</div>
                <h3 className="font-semibold text-lg">Secure & Reliable</h3>
                <p className="text-sm text-muted-foreground">
                  Enterprise-grade security with Supabase ensuring your data is always protected.
                </p>
              </div>

              <div className="flex flex-col gap-3 p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 transition-colors">
                <div className="text-3xl">⚡</div>
                <h3 className="font-semibold text-lg">Fast & Responsive</h3>
                <p className="text-sm text-muted-foreground">
                  Built with modern technology for lightning-fast performance and smooth interactions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full border-t border-t-foreground/10">
          <div className="w-full flex justify-center">
            <div className="w-full max-w-6xl flex items-center justify-between p-6 px-5 text-sm text-muted-foreground">
              <p>&copy; 2024 Dashboards. All rights reserved.</p>
              <p>
                Powered by{" "}
                <a
                  href="https://supabase.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground hover:underline font-medium"
                >
                  Supabase
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
