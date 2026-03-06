import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle,
  ChevronDown,
  Compass,
  CreditCard,
  Eye,
  Globe,
  Heart,
  LogOut,
  Menu,
  Phone,
  Shield,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const PHONE = "458-296-4483";
const PHONE_TEL = "tel:4582964483";
const PAYPAL_URL = "https://www.paypal.me/misstakenny";

// ─── Noise overlay helper ─────────────────────────────────────────────────────
const noiseDataUri =
  "data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E";

// ─── Admin Panel ──────────────────────────────────────────────────────────────
function AdminPage() {
  const { actor, isFetching } = useActor();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState(false);

  const visitorQuery = useQuery({
    queryKey: ["visitorCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getVisitorCount();
    },
    enabled: !!actor && !isFetching && loggedIn,
  });

  const inquiriesQuery = useQuery({
    queryKey: ["allInquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllInquiries();
    },
    enabled: !!actor && !isFetching && loggedIn,
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "Dixionsinider" && password === "Bigdickenergy") {
      setLoggedIn(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(145deg, oklch(0.16 0.03 15) 0%, oklch(0.20 0.04 340) 100%)",
      }}
    >
      {/* Admin header */}
      <header
        className="py-4 px-6 flex items-center justify-between"
        style={{ borderBottom: "1px solid oklch(1 0 0 / 0.08)" }}
      >
        <div className="flex items-center gap-3">
          <Shield size={20} style={{ color: "oklch(0.65 0.18 15)" }} />
          <span className="font-display text-xl font-bold text-cream">
            Admin Panel
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium"
            style={{
              background: "oklch(0.65 0.18 15 / 0.20)",
              color: "oklch(0.85 0.12 15)",
            }}
          >
            Misssta Kenny
          </span>
        </div>
        <a
          href="/"
          data-ocid="admin.link"
          className="text-cream/50 hover:text-rose-light transition-colors text-sm flex items-center gap-2"
        >
          <ArrowRight size={14} className="rotate-180" />
          Back to Site
        </a>
      </header>

      <main className="flex-1 container mx-auto px-6 py-12 max-w-4xl">
        <AnimatePresence mode="wait">
          {!loggedIn ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="max-w-md mx-auto"
            >
              <div className="text-center mb-10">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "oklch(0.65 0.18 15 / 0.20)" }}
                >
                  <Shield size={28} style={{ color: "oklch(0.85 0.12 15)" }} />
                </div>
                <h1 className="font-display text-3xl font-black text-cream mb-2">
                  Admin Access
                </h1>
                <p className="text-cream/50 text-sm">
                  Enter your credentials to continue
                </p>
              </div>

              <form
                onSubmit={handleLogin}
                className="rounded-2xl p-8 space-y-5"
                style={{
                  background: "oklch(1 0 0 / 0.05)",
                  border: "1px solid oklch(1 0 0 / 0.10)",
                }}
              >
                <div>
                  <Label
                    htmlFor="admin-username"
                    className="text-cream/70 text-xs tracking-wide uppercase mb-2 block"
                  >
                    Username
                  </Label>
                  <Input
                    id="admin-username"
                    data-ocid="admin.input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    autoComplete="username"
                    required
                    className="rounded-xl"
                    style={{
                      background: "oklch(1 0 0 / 0.06)",
                      borderColor: "oklch(1 0 0 / 0.15)",
                      color: "oklch(0.97 0.015 80)",
                    }}
                  />
                </div>

                <div>
                  <Label
                    htmlFor="admin-password"
                    className="text-cream/70 text-xs tracking-wide uppercase mb-2 block"
                  >
                    Password
                  </Label>
                  <Input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    required
                    className="rounded-xl"
                    style={{
                      background: "oklch(1 0 0 / 0.06)",
                      borderColor: "oklch(1 0 0 / 0.15)",
                      color: "oklch(0.97 0.015 80)",
                    }}
                  />
                </div>

                <AnimatePresence>
                  {loginError && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      data-ocid="admin.error_state"
                      className="flex items-center gap-2 text-sm"
                      style={{ color: "oklch(0.65 0.22 27)" }}
                    >
                      <AlertCircle size={15} />
                      <span>Invalid username or password.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Button
                  type="submit"
                  data-ocid="admin.submit_button"
                  className="w-full font-bold rounded-full py-3 text-sm tracking-wide transition-all"
                  style={{
                    background: "oklch(0.65 0.18 15)",
                    color: "oklch(0.97 0.015 80)",
                  }}
                >
                  Sign In
                </Button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
            >
              {/* Dashboard header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="font-display text-3xl font-black text-cream mb-1">
                    Dashboard
                  </h1>
                  <p className="text-cream/50 text-sm">
                    Welcome back, Dixionsinider
                  </p>
                </div>
                <Button
                  data-ocid="admin.logout_button"
                  onClick={() => {
                    setLoggedIn(false);
                    setUsername("");
                    setPassword("");
                  }}
                  className="gap-2 rounded-full text-sm"
                  style={{
                    background: "oklch(1 0 0 / 0.08)",
                    color: "oklch(0.97 0.015 80)",
                  }}
                >
                  <LogOut size={14} />
                  Logout
                </Button>
              </div>

              {/* Stats card */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div
                  className="rounded-2xl p-6"
                  style={{
                    background: "oklch(1 0 0 / 0.05)",
                    border: "1px solid oklch(1 0 0 / 0.10)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Eye size={18} style={{ color: "oklch(0.85 0.12 15)" }} />
                    <span className="text-cream/60 text-sm uppercase tracking-wide">
                      Total Visitors
                    </span>
                  </div>
                  <p
                    className="font-display text-4xl font-black"
                    style={{ color: "oklch(0.85 0.12 15)" }}
                  >
                    {visitorQuery.isLoading
                      ? "..."
                      : Number(visitorQuery.data ?? 0).toLocaleString()}
                  </p>
                </div>

                <div
                  className="rounded-2xl p-6"
                  style={{
                    background: "oklch(1 0 0 / 0.05)",
                    border: "1px solid oklch(1 0 0 / 0.10)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Users
                      size={18}
                      style={{ color: "oklch(0.75 0.14 290)" }}
                    />
                    <span className="text-cream/60 text-sm uppercase tracking-wide">
                      Inquiries
                    </span>
                  </div>
                  <p
                    className="font-display text-4xl font-black"
                    style={{ color: "oklch(0.75 0.14 290)" }}
                  >
                    {inquiriesQuery.isLoading
                      ? "..."
                      : (inquiriesQuery.data?.length ?? 0)}
                  </p>
                </div>
              </div>

              {/* Inquiries list */}
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "oklch(1 0 0 / 0.04)",
                  border: "1px solid oklch(1 0 0 / 0.10)",
                }}
              >
                <div
                  className="px-6 py-4 flex items-center gap-2"
                  style={{ borderBottom: "1px solid oklch(1 0 0 / 0.08)" }}
                >
                  <Heart size={16} style={{ color: "oklch(0.65 0.18 15)" }} />
                  <h2 className="font-display text-lg font-bold text-cream">
                    Contact Inquiries
                  </h2>
                </div>

                {inquiriesQuery.isLoading ? (
                  <div
                    className="p-8 text-center"
                    data-ocid="admin.loading_state"
                  >
                    <div className="w-8 h-8 border-2 border-cream/20 border-t-rose rounded-full animate-spin mx-auto mb-3" />
                    <p className="text-cream/40 text-sm">
                      Loading inquiries...
                    </p>
                  </div>
                ) : !inquiriesQuery.data || inquiriesQuery.data.length === 0 ? (
                  <div
                    className="p-12 text-center"
                    data-ocid="admin.empty_state"
                  >
                    <Heart
                      size={32}
                      className="mx-auto mb-3 opacity-20"
                      style={{ color: "oklch(0.65 0.18 15)" }}
                    />
                    <p className="text-cream/50 text-sm">No submissions yet</p>
                    <p className="text-cream/30 text-xs mt-1">
                      Messages from the contact form will appear here
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-white/5">
                    {inquiriesQuery.data.map((inquiry, idx) => (
                      <div
                        key={`${inquiry.email}-${String(inquiry.timestamp)}`}
                        data-ocid={`admin.item.${idx + 1}`}
                        className="px-6 py-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                          <div>
                            <span className="font-semibold text-cream text-sm">
                              {inquiry.name}
                            </span>
                            <span className="text-cream/40 text-xs ml-3">
                              {inquiry.email}
                            </span>
                          </div>
                          <span className="text-cream/30 text-xs">
                            {new Date(
                              Number(inquiry.timestamp) / 1_000_000,
                            ).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-cream/60 text-sm leading-relaxed">
                          {inquiry.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer
        className="py-6 text-center"
        style={{ borderTop: "1px solid oklch(1 0 0 / 0.08)" }}
      >
        <p className="text-cream/20 text-xs">
          Misssta Kenny Admin · Confidential
        </p>
      </footer>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "About", href: "#about" },
    { label: "Support", href: "#support" },
    { label: "Stories", href: "#stories" },
    { label: "Pay", href: "#pay" },
    { label: "Reach Out", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-warm-dark/95 backdrop-blur-md shadow-warm-deep"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          data-ocid="nav.link"
          className="font-display text-xl font-bold text-cream tracking-tight"
        >
          Misssta Kenny
          <span className="text-rose inline-block w-1.5 h-1.5 rounded-full ml-0.5 mb-1 align-middle" />
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-ocid="nav.link"
                className="text-cream/70 hover:text-rose-light text-sm font-medium tracking-wide transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href={PHONE_TEL} className="hidden md:block">
          <Button
            data-ocid="nav.primary_button"
            className="bg-rose text-cream font-bold hover:bg-rose-dark transition-colors duration-200 px-5 py-2 rounded-full text-sm tracking-wide gap-2 shadow-rose-soft"
          >
            <Phone size={14} />
            Call Now
          </Button>
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          data-ocid="nav.toggle"
          className="md:hidden text-cream p-1"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-warm-dark border-t border-white/10"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  onClick={() => setMobileOpen(false)}
                  className="text-cream/80 hover:text-rose-light text-sm font-medium tracking-wide transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href={PHONE_TEL}>
                <Button
                  data-ocid="nav.primary_button"
                  className="w-full bg-rose text-cream font-bold hover:bg-rose-dark transition-colors rounded-full text-sm tracking-wide gap-2"
                  onClick={() => setMobileOpen(false)}
                >
                  <Phone size={14} />
                  Call {PHONE}
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, oklch(0.18 0.035 15) 0%, oklch(0.22 0.04 340) 50%, oklch(0.20 0.03 290) 100%)",
      }}
    >
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("${noiseDataUri}")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Soft radial glow */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "oklch(0.65 0.18 15 / 0.12)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: "oklch(0.72 0.10 290 / 0.10)" }}
      />

      {/* Rose top accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-rose to-transparent" />

      <div className="container mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            <motion.p
              variants={fadeUp}
              className="text-rose-light font-sans text-sm font-semibold tracking-[0.2em] uppercase mb-5 flex items-center gap-2"
            >
              <span className="w-8 h-px bg-rose-light inline-block" />
              Women Only · Safe Space
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-cream leading-[1.05] tracking-tight mb-6"
            >
              You Don't Have
              <br />
              to Figure It
              <br />
              <span className="italic" style={{ color: "oklch(0.85 0.12 15)" }}>
                Out Alone.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-cream/75 text-lg leading-relaxed mb-4 max-w-md font-medium"
            >
              For women 18–38 navigating life's messy middle — we're here for
              you.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-cream/55 text-base leading-relaxed mb-6 max-w-md"
            >
              Whether it's daddy issues, a career curveball, a quarter-life
              crisis, or just needing someone in your corner — Misssta Kenny is
              your safe space. Women only. No judgment. Real talk.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mb-8 inline-flex items-center gap-3 px-5 py-3 rounded-2xl"
              style={{
                background: "oklch(0.65 0.18 15 / 0.18)",
                border: "1px solid oklch(0.65 0.18 15 / 0.30)",
              }}
            >
              <Phone size={15} style={{ color: "oklch(0.85 0.12 15)" }} />
              <div>
                <p className="text-cream font-bold text-sm">
                  Free 10-Minute Consultation
                </p>
                <p className="text-cream/55 text-xs">
                  Phone sessions available for a fee · Call anytime
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href={PHONE_TEL}>
                <Button
                  data-ocid="hero.primary_button"
                  size="lg"
                  className="bg-rose text-cream font-bold hover:bg-rose-dark transition-all duration-200 px-8 py-3 rounded-full text-base tracking-wide shadow-rose-glow gap-2"
                >
                  <Phone size={16} />
                  Call {PHONE}
                </Button>
              </a>
              <a href={PAYPAL_URL} target="_blank" rel="noopener noreferrer">
                <Button
                  data-ocid="hero.pay_button"
                  size="lg"
                  className="font-bold transition-all duration-200 px-8 py-3 rounded-full text-base tracking-wide gap-2"
                  style={{
                    background: "oklch(0.78 0.16 85)",
                    color: "oklch(0.18 0.04 85)",
                  }}
                >
                  <CreditCard size={16} />
                  Pay Here Now
                </Button>
              </a>
              <a href="#about">
                <Button
                  data-ocid="hero.secondary_button"
                  variant="outline"
                  size="lg"
                  className="border-cream/30 text-cream hover:bg-cream/10 hover:border-cream/50 px-8 py-3 rounded-full text-base tracking-wide transition-all duration-200 gap-2"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Button>
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={fadeUp}
              className="mt-12 flex items-center gap-5"
            >
              <div className="flex -space-x-2.5">
                {["F", "A", "M", "S", "T"].map((initial, i) => (
                  <div
                    key={initial}
                    className="w-9 h-9 rounded-full border-2 border-warm-dark flex items-center justify-center text-cream text-xs font-bold"
                    style={{
                      zIndex: 6 - i,
                      background: [
                        "oklch(0.65 0.18 15)",
                        "oklch(0.55 0.12 330)",
                        "oklch(0.72 0.10 290)",
                        "oklch(0.60 0.15 20)",
                        "oklch(0.50 0.13 340)",
                      ][i],
                    }}
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-cream font-semibold text-sm">
                  180+ women helped
                </p>
                <p className="text-cream/50 text-xs mt-0.5">
                  Real women. Real stories. Real change.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer soft glow */}
              <div
                className="absolute -inset-6 rounded-full blur-3xl"
                style={{ background: "oklch(0.65 0.18 15 / 0.18)" }}
              />
              {/* Decorative rose ring */}
              <div
                className="absolute -inset-2 rounded-full border-2"
                style={{ borderColor: "oklch(0.65 0.18 15 / 0.35)" }}
              />
              <div
                className="absolute -inset-5 rounded-full border"
                style={{ borderColor: "oklch(0.65 0.18 15 / 0.15)" }}
              />
              <img
                src="/assets/generated/kenny-hero.dim_800x900.jpg"
                alt="Misssta Kenny — Life Coach"
                className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover object-top"
                style={{
                  border: "4px solid oklch(0.65 0.18 15 / 0.60)",
                  boxShadow: "0 20px 60px oklch(0.20 0.03 15 / 0.4)",
                }}
              />
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 text-cream px-4 py-2.5 rounded-2xl shadow-warm-deep"
                style={{ background: "oklch(0.65 0.18 15)" }}
              >
                <p className="font-bold text-xs tracking-widest uppercase opacity-80">
                  Women Only
                </p>
                <p className="font-display text-lg font-black leading-tight">
                  Safe Space ♥
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{
          repeat: Number.POSITIVE_INFINITY,
          duration: 2,
          ease: "easeInOut",
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/40 hover:text-rose-light transition-colors"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
const valuePillars = [
  "Daddy Issues & Family Wounds",
  "Life Crisis Navigation",
  "Work & Career Trouble",
  "Friendship & Belonging",
];

function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="/assets/generated/kenny-hero.dim_800x900.jpg"
                alt="Misssta Kenny"
                className="w-full max-w-sm mx-auto lg:mx-0 object-cover object-top aspect-[4/5] rounded-3xl"
                style={{ filter: "contrast(1.02) saturate(1.05)" }}
              />
              {/* Soft rose corner accent */}
              <div
                className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-3xl opacity-70"
                style={{ background: "oklch(0.65 0.18 15 / 0.25)" }}
              />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 text-cream px-6 py-4 shadow-warm-deep rounded-2xl hidden md:block"
              style={{ background: "oklch(0.28 0.04 340)" }}
            >
              <p
                className="font-display text-4xl font-black"
                style={{ color: "oklch(0.85 0.12 15)" }}
              >
                180+
              </p>
              <p className="text-cream/70 text-xs tracking-wide uppercase mt-0.5">
                Women Helped
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              variants={fadeUp}
              className="text-rose font-semibold text-xs tracking-[0.2em] uppercase mb-3 flex items-center gap-2"
            >
              <span className="w-6 h-px bg-rose inline-block" />
              About Misssta Kenny
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl font-black text-foreground leading-tight mb-6"
            >
              A Friend. A Coach.
              <br />
              <span className="italic" style={{ color: "oklch(0.65 0.18 15)" }}>
                A Safe Space.
              </span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="space-y-4 text-foreground/70 leading-relaxed"
            >
              <p>
                Over 180 women in crisis have found a friend, a guide, and a
                fresh start through Misssta Kenny. She gets it — the family
                wounds, the workplace battles, the late-night spiral of "what am
                I doing with my life?"
              </p>
              <p>
                She's not here to lecture you. She's here to walk with you. If
                you like to party, you like to play, and you've got issues —
                come this way. We can comply. My name is what you want it to be,
                and my age is what you say it is. So don't be afraid to holler.
              </p>
              <p
                className="font-medium"
                style={{ color: "oklch(0.40 0.06 20)" }}
              >
                Women only. Always confidential.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-6 rounded-xl px-5 py-4 flex items-start gap-3"
              style={{
                background: "oklch(0.65 0.18 15 / 0.09)",
                border: "1px solid oklch(0.65 0.18 15 / 0.20)",
              }}
            >
              <Phone
                size={16}
                className="mt-0.5 flex-shrink-0"
                style={{ color: "oklch(0.65 0.18 15)" }}
              />
              <div>
                <p className="font-bold text-foreground text-sm">
                  Free 10-Minute Consultation
                </p>
                <p className="text-foreground/60 text-xs leading-relaxed mt-0.5">
                  Phone sessions available for a fee. Call us at{" "}
                  <a
                    href={PHONE_TEL}
                    className="font-bold hover:underline"
                    style={{ color: "oklch(0.55 0.18 15)" }}
                  >
                    {PHONE}
                  </a>{" "}
                  — Homeboy Shopping Network &amp; ReuP Industry 541.
                </p>
              </div>
            </motion.div>

            {/* Value pillars */}
            <motion.div
              variants={fadeUp}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {valuePillars.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{ background: "oklch(0.65 0.18 15 / 0.08)" }}
                >
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: "oklch(0.65 0.18 15)" }}
                  />
                  <span className="text-sm font-medium text-foreground/80">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-3"
            >
              <a href={PHONE_TEL}>
                <Button
                  data-ocid="about.primary_button"
                  className="bg-rose text-cream hover:bg-rose-dark px-7 py-3 rounded-full text-sm font-bold tracking-wide transition-all gap-2"
                >
                  <Phone size={14} />
                  Call Now — {PHONE}
                </Button>
              </a>
              <a href={PAYPAL_URL} target="_blank" rel="noopener noreferrer">
                <Button
                  data-ocid="about.secondary_button"
                  className="px-7 py-3 rounded-full text-sm font-bold tracking-wide transition-all gap-2"
                  style={{
                    background: "oklch(0.78 0.16 85)",
                    color: "oklch(0.18 0.04 85)",
                  }}
                >
                  <CreditCard size={14} />
                  Book &amp; Pay
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Support / Services ───────────────────────────────────────────────────────
const services = [
  {
    icon: Heart,
    title: "Healing Family Wounds",
    description:
      "For when childhood patterns keep showing up in your adult life. Daddy issues, toxic dynamics, generational pain — we work through it together.",
    ocid: "support.item.1",
    hue: "oklch(0.65 0.18 15 / 0.20)",
    iconColor: "oklch(0.85 0.12 15)",
  },
  {
    icon: Compass,
    title: "Life Crisis Support",
    description:
      "Quarter-life, mid-twenties spiral, or just feeling completely lost? We help you find your footing and build a path forward.",
    ocid: "support.item.2",
    hue: "oklch(0.72 0.10 290 / 0.20)",
    iconColor: "oklch(0.75 0.14 290)",
  },
  {
    icon: Briefcase,
    title: "Work & Career Trouble",
    description:
      "Difficult bosses, toxic workplaces, imposter syndrome, knowing when to stay or go — you deserve support on this too.",
    ocid: "support.item.3",
    hue: "oklch(0.55 0.12 330 / 0.20)",
    iconColor: "oklch(0.75 0.12 330)",
  },
  {
    icon: Users,
    title: "Friendship & Accountability",
    description:
      "Sometimes you just need a friend who gets it. We offer community, connection, and someone in your corner.",
    ocid: "support.item.4",
    hue: "oklch(0.65 0.14 60 / 0.20)",
    iconColor: "oklch(0.75 0.16 60)",
  },
];

function Support() {
  return (
    <section
      id="support"
      className="py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.18 0.035 15) 0%, oklch(0.22 0.04 340) 100%)",
      }}
    >
      {/* Top noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("${noiseDataUri}")`,
          backgroundSize: "200px 200px",
        }}
      />

      <div className="container mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-rose-light font-semibold text-xs tracking-[0.2em] uppercase mb-3 flex items-center justify-center gap-2"
          >
            <span className="w-6 h-px bg-rose-light inline-block" />
            How We Can Help
            <span className="w-6 h-px bg-rose-light inline-block" />
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-black text-cream"
          >
            Whatever You're
            <br />
            <span className="italic" style={{ color: "oklch(0.85 0.12 15)" }}>
              Going Through
            </span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((svc) => (
            <motion.div
              key={svc.title}
              variants={fadeUp}
              data-ocid={svc.ocid}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative rounded-2xl p-7 cursor-default transition-all duration-300"
              style={{
                background: "oklch(1 0 0 / 0.04)",
                border: "1px solid oklch(1 0 0 / 0.10)",
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
                style={{ background: svc.hue }}
              >
                <svc.icon size={22} style={{ color: svc.iconColor }} />
              </div>

              <h3 className="font-display text-xl font-bold text-cream mb-3 leading-snug">
                {svc.title}
              </h3>
              <p className="text-cream/55 text-sm leading-relaxed">
                {svc.description}
              </p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent, ${svc.iconColor}, transparent)`,
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Phone CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <a href={PHONE_TEL}>
            <Button
              data-ocid="support.primary_button"
              size="lg"
              className="bg-rose text-cream font-bold hover:bg-rose-dark transition-all rounded-full px-10 py-4 text-base gap-2 shadow-rose-glow"
            >
              <Phone size={18} />
              Call {PHONE}
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  {
    name: "Sofia M.",
    role: "Marketing Coordinator, 26",
    quote:
      "I came in not knowing how to talk about my dad. Misssta Kenny helped me understand how those old wounds were affecting every relationship I had. I finally feel free.",
    initial: "S",
    ocid: "stories.item.1",
  },
  {
    name: "Aaliyah R.",
    role: "Teacher, 31",
    quote:
      "I was completely lost at work and in life. She didn't judge me — she just sat with me in it and helped me find my next step. Honestly felt like talking to a best friend.",
    initial: "A",
    ocid: "stories.item.2",
  },
  {
    name: "Priya D.",
    role: "Recent Graduate, 23",
    quote:
      "I was spiraling for months before I found this. The 'women only' part matters so much to me. It's the safest space I've ever been in.",
    initial: "P",
    ocid: "stories.item.3",
  },
];

function Testimonials() {
  return (
    <section id="stories" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-rose font-semibold text-xs tracking-[0.2em] uppercase mb-3 flex items-center justify-center gap-2"
          >
            <span className="w-6 h-px bg-rose inline-block" />
            Real Women, Real Stories
            <span className="w-6 h-px bg-rose inline-block" />
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-black text-foreground"
          >
            You're Not Alone
            <br />
            <span className="italic" style={{ color: "oklch(0.65 0.18 15)" }}>
              in This
            </span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              data-ocid={t.ocid}
              className="rounded-2xl p-8 shadow-card flex flex-col"
              style={{
                background: "oklch(0.99 0.005 60)",
                border: "1px solid oklch(0.65 0.18 15 / 0.12)",
              }}
            >
              {/* Opening quote mark */}
              <span
                className="font-display text-6xl leading-none mb-3 font-black"
                style={{ color: "oklch(0.65 0.18 15 / 0.25)" }}
              >
                "
              </span>

              {/* Quote */}
              <blockquote className="text-foreground/75 leading-relaxed text-sm flex-1 mb-6">
                {t.quote}
              </blockquote>

              {/* Author */}
              <div
                className="flex items-center gap-3 pt-5"
                style={{ borderTop: "1px solid oklch(0.65 0.18 15 / 0.12)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-cream text-sm font-bold"
                  style={{ background: "oklch(0.65 0.18 15)" }}
                >
                  {t.initial}
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Visitor Map / Stats ──────────────────────────────────────────────────────
function VisitorStats() {
  const { actor, isFetching } = useActor();
  const mapRef = useRef<HTMLDivElement>(null);

  const visitorQuery = useQuery({
    queryKey: ["visitorCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getVisitorCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60_000,
  });

  // Inject ClustrMaps script
  useEffect(() => {
    if (!mapRef.current) return;
    const container = mapRef.current;

    // Clear any old script
    const old = document.getElementById("clustrmaps-script");
    if (old) old.remove();

    const script = document.createElement("script");
    script.id = "clustrmaps-script";
    script.type = "text/javascript";
    script.src =
      "//cdn.clustrmaps.com/map_v2.js?cl=ffffff&w=a&t=tt&d=siteId&co=2d2d2d&ct=ffffff&cmo=65181500&cmn=ff5353";
    container.appendChild(script);

    return () => {
      const s = document.getElementById("clustrmaps-script");
      if (s) s.remove();
    };
  }, []);

  return (
    <section
      id="visitors"
      className="py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.20 0.04 340) 0%, oklch(0.18 0.035 15) 100%)",
      }}
    >
      <div className="container mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12"
        >
          <motion.p
            variants={fadeUp}
            className="text-rose-light font-semibold text-xs tracking-[0.2em] uppercase mb-3 flex items-center justify-center gap-2"
          >
            <span className="w-6 h-px bg-rose-light inline-block" />
            Our Community Reaches
            <span className="w-6 h-px bg-rose-light inline-block" />
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-black text-cream"
          >
            Women From
            <br />
            <span className="italic" style={{ color: "oklch(0.85 0.12 15)" }}>
              Everywhere
            </span>
          </motion.h2>
        </motion.div>

        {/* Live counter */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center mb-10"
        >
          <div
            className="flex items-center gap-6 px-8 py-5 rounded-2xl"
            style={{
              background: "oklch(1 0 0 / 0.05)",
              border: "1px solid oklch(0.65 0.18 15 / 0.25)",
            }}
          >
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center mb-1">
                <Eye size={16} style={{ color: "oklch(0.85 0.12 15)" }} />
                <span className="text-cream/50 text-xs uppercase tracking-widest">
                  Total Visitors
                </span>
              </div>
              <p
                className="font-display text-5xl font-black"
                style={{ color: "oklch(0.85 0.12 15)" }}
              >
                {visitorQuery.isLoading
                  ? "..."
                  : Number(visitorQuery.data ?? 0).toLocaleString()}
              </p>
            </div>
            <div
              className="w-px h-12 self-center"
              style={{ background: "oklch(1 0 0 / 0.10)" }}
            />
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center mb-1">
                <Globe size={16} style={{ color: "oklch(0.75 0.14 290)" }} />
                <span className="text-cream/50 text-xs uppercase tracking-widest">
                  Worldwide
                </span>
              </div>
              <p
                className="font-display text-5xl font-black"
                style={{ color: "oklch(0.75 0.14 290)" }}
              >
                180+
              </p>
              <p className="text-cream/30 text-xs mt-1">Women Helped</p>
            </div>
          </div>
        </motion.div>

        {/* ClustrMaps widget container */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div
            className="rounded-2xl overflow-hidden p-6 w-full max-w-lg text-center"
            style={{
              background: "oklch(1 0 0 / 0.04)",
              border: "1px solid oklch(1 0 0 / 0.10)",
            }}
          >
            <p className="text-cream/40 text-xs uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
              <Globe size={12} />
              Visitor Map
            </p>
            {/* ClustrMaps renders here */}
            <div
              ref={mapRef}
              className="min-h-[180px] flex items-center justify-center"
            >
              <div className="text-center">
                <div className="text-5xl mb-3">🌍</div>
                <p className="text-cream/40 text-sm">Visitor map loading...</p>
                <p className="text-cream/25 text-xs mt-1">
                  Populates as traffic arrives
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Pay Section ──────────────────────────────────────────────────────────────
function PaySection() {
  return (
    <section id="pay" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 max-w-2xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-rose font-semibold text-xs tracking-[0.2em] uppercase mb-3 flex items-center justify-center gap-2"
          >
            <span className="w-6 h-px bg-rose inline-block" />
            Book a Session
            <span className="w-6 h-px bg-rose inline-block" />
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-black text-foreground mb-4"
          >
            Ready to Start?
            <br />
            <span className="italic" style={{ color: "oklch(0.65 0.18 15)" }}>
              Pay Securely
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-foreground/60 leading-relaxed mb-10 max-w-md mx-auto"
          >
            Book a phone coaching session and pay securely through PayPal. First
            10 minutes are always free — just call us at{" "}
            <a
              href={PHONE_TEL}
              className="font-bold hover:underline"
              style={{ color: "oklch(0.55 0.18 15)" }}
            >
              {PHONE}
            </a>
            .
          </motion.p>

          {/* Payment card */}
          <motion.div
            variants={fadeUp}
            className="rounded-3xl p-8 md:p-10 shadow-card mx-auto"
            style={{
              background: "oklch(0.99 0.005 60)",
              border: "1px solid oklch(0.65 0.18 15 / 0.15)",
            }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: "oklch(0.78 0.16 85 / 0.20)" }}
            >
              <CreditCard size={26} style={{ color: "oklch(0.55 0.16 85)" }} />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              Phone Coaching Session
            </h3>
            <p className="text-foreground/60 text-sm mb-6 leading-relaxed">
              One-on-one phone session with Misssta Kenny. Flexible rates — pay
              what works for you. Real talk, real support, real change.
            </p>
            <div
              className="rounded-xl px-4 py-3 mb-6 text-left"
              style={{ background: "oklch(0.65 0.18 15 / 0.08)" }}
            >
              <ul className="space-y-2 text-sm text-foreground/70">
                <li className="flex items-center gap-2">
                  <CheckCircle
                    size={14}
                    style={{ color: "oklch(0.65 0.18 15)" }}
                  />
                  Free 10-minute intro call
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle
                    size={14}
                    style={{ color: "oklch(0.65 0.18 15)" }}
                  />
                  Confidential &amp; women-only
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle
                    size={14}
                    style={{ color: "oklch(0.65 0.18 15)" }}
                  />
                  Secure PayPal payment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle
                    size={14}
                    style={{ color: "oklch(0.65 0.18 15)" }}
                  />
                  Schedule at your convenience
                </li>
              </ul>
            </div>
            <a
              href={PAYPAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button
                data-ocid="pay.primary_button"
                size="lg"
                className="w-full font-bold transition-all duration-200 rounded-full text-base tracking-wide gap-2 shadow-rose-soft"
                style={{
                  background: "oklch(0.78 0.16 85)",
                  color: "oklch(0.18 0.04 85)",
                }}
              >
                <CreditCard size={18} />
                Pay Here Now via PayPal
              </Button>
            </a>
            <p className="text-foreground/30 text-xs mt-4 text-center">
              You'll be redirected to PayPal to complete your payment securely.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const { actor, isFetching } = useActor();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data: typeof form) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitInquiry(data);
    },
    onSuccess: () => {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    mutation.mutate(form);
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(145deg, oklch(0.18 0.035 15) 0%, oklch(0.24 0.04 340) 60%, oklch(0.20 0.03 290) 100%)",
      }}
    >
      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("${noiseDataUri}")`,
          backgroundSize: "200px 200px",
        }}
      />

      <div className="container mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12"
        >
          <motion.p
            variants={fadeUp}
            className="text-rose-light font-semibold text-xs tracking-[0.2em] uppercase mb-3 flex items-center justify-center gap-2"
          >
            <span className="w-6 h-px bg-rose-light inline-block" />
            Reach Out
            <span className="w-6 h-px bg-rose-light inline-block" />
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-black text-cream mb-4"
          >
            We're Here When
            <br />
            <span className="italic" style={{ color: "oklch(0.85 0.12 15)" }}>
              You're Ready
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-cream/55 leading-relaxed max-w-md mx-auto mb-2"
          >
            No pressure. No pitch. Just a real conversation. Give us a call
            whenever you're ready — we'll be here.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="text-cream/45 text-sm max-w-sm mx-auto"
            style={{ color: "oklch(0.85 0.12 15 / 0.80)" }}
          >
            Free 10-minute consultation · Phone sessions available for a fee
          </motion.p>
        </motion.div>

        {/* BIG phone CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <a
            href={PHONE_TEL}
            data-ocid="contact.primary_button"
            className="group inline-flex flex-col items-center gap-2 px-10 py-7 rounded-3xl transition-all duration-300 shadow-rose-glow hover:shadow-rose-glow"
            style={{
              background: "oklch(0.65 0.18 15)",
              boxShadow: "0 0 60px oklch(0.65 0.18 15 / 0.35)",
            }}
          >
            <span className="text-cream/75 text-sm font-medium tracking-widest uppercase flex items-center gap-2">
              <Phone size={14} />
              Tap to Call
            </span>
            <span className="font-display text-4xl md:text-5xl font-black text-cream tracking-tight group-hover:scale-105 transition-transform duration-200">
              {PHONE}
            </span>
          </a>
        </motion.div>

        {/* Pay CTA near contact */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <a href={PAYPAL_URL} target="_blank" rel="noopener noreferrer">
            <Button
              data-ocid="contact.secondary_button"
              size="lg"
              className="font-bold transition-all duration-200 px-10 rounded-full text-base tracking-wide gap-2"
              style={{
                background: "oklch(0.78 0.16 85)",
                color: "oklch(0.18 0.04 85)",
              }}
            >
              <CreditCard size={18} />
              Pay Here Now
            </Button>
          </a>
        </motion.div>

        {/* Form — secondary */}
        <div className="max-w-xl mx-auto">
          <p className="text-cream/40 text-center text-xs tracking-widest uppercase mb-6">
            — Or send us a message —
          </p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  data-ocid="contact.success_state"
                  className="rounded-2xl p-10 text-center"
                  style={{
                    background: "oklch(1 0 0 / 0.05)",
                    border: "1px solid oklch(0.65 0.18 15 / 0.35)",
                  }}
                >
                  <CheckCircle
                    size={44}
                    className="mx-auto mb-4"
                    style={{ color: "oklch(0.85 0.12 15)" }}
                  />
                  <h3 className="font-display text-2xl font-bold text-cream mb-2">
                    Message Received!
                  </h3>
                  <p className="text-cream/60">
                    Misssta Kenny will be in touch with you soon. You've got
                    this. ♥
                  </p>
                  <Button
                    className="mt-6 bg-rose text-cream font-bold hover:bg-rose-dark rounded-full text-sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="rounded-2xl p-8 md:p-10 space-y-5"
                  style={{
                    background: "oklch(1 0 0 / 0.05)",
                    border: "1px solid oklch(1 0 0 / 0.10)",
                  }}
                >
                  {/* Name */}
                  <div>
                    <Label
                      htmlFor="contact-name"
                      className="text-cream/70 text-xs tracking-wide uppercase mb-2 block"
                    >
                      Your Name
                    </Label>
                    <Input
                      id="contact-name"
                      data-ocid="contact.input"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      required
                      className="rounded-xl"
                      style={{
                        background: "oklch(1 0 0 / 0.06)",
                        borderColor: "oklch(1 0 0 / 0.15)",
                        color: "oklch(0.97 0.015 80)",
                      }}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <Label
                      htmlFor="contact-email"
                      className="text-cream/70 text-xs tracking-wide uppercase mb-2 block"
                    >
                      Email Address
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      data-ocid="contact.email.input"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      required
                      className="rounded-xl"
                      style={{
                        background: "oklch(1 0 0 / 0.06)",
                        borderColor: "oklch(1 0 0 / 0.15)",
                        color: "oklch(0.97 0.015 80)",
                      }}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <Label
                      htmlFor="contact-message"
                      className="text-cream/70 text-xs tracking-wide uppercase mb-2 block"
                    >
                      What's on your mind?
                    </Label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.textarea"
                      placeholder="Share whatever you're comfortable with. We're listening."
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      required
                      rows={5}
                      className="rounded-xl resize-none"
                      style={{
                        background: "oklch(1 0 0 / 0.06)",
                        borderColor: "oklch(1 0 0 / 0.15)",
                        color: "oklch(0.97 0.015 80)",
                      }}
                    />
                  </div>

                  {/* Error state */}
                  <AnimatePresence>
                    {mutation.isError && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        data-ocid="contact.error_state"
                        className="flex items-center gap-2 text-destructive text-sm"
                      >
                        <AlertCircle size={15} />
                        <span>Something went wrong. Please try again.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    disabled={mutation.isPending || isFetching}
                    className="w-full bg-rose text-cream font-bold hover:bg-rose-dark disabled:opacity-60 transition-all rounded-full py-3 text-sm tracking-wide shadow-rose-soft"
                  >
                    {mutation.isPending ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Message
                        <ArrowRight size={14} />
                      </span>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;
  const { actor, isFetching } = useActor();

  const visitorQuery = useQuery({
    queryKey: ["visitorCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getVisitorCount();
    },
    enabled: !!actor && !isFetching,
  });

  return (
    <footer
      className="py-10"
      style={{
        background: "oklch(0.16 0.03 15)",
        borderTop: "1px solid oklch(1 0 0 / 0.08)",
      }}
    >
      <div className="container mx-auto px-6 text-center">
        <p className="font-display text-2xl font-black text-cream mb-1">
          Misssta Kenny
          <span
            className="inline-block w-1.5 h-1.5 rounded-full ml-1.5 mb-1 align-middle"
            style={{ background: "oklch(0.65 0.18 15)" }}
          />
        </p>
        <p
          className="text-xs tracking-wide uppercase mb-1"
          style={{ color: "oklch(0.65 0.18 15 / 0.70)" }}
        >
          Your safe space. Women only.
        </p>
        <p className="text-cream/30 text-xs mb-3 tracking-wide">
          Homeboy Shopping Network · ReuP Industry 541
        </p>
        <a
          href={PHONE_TEL}
          data-ocid="footer.primary_button"
          className="inline-flex items-center gap-2 text-cream/60 hover:text-rose-light transition-colors text-sm mb-3"
        >
          <Phone size={13} />
          {PHONE}
        </a>
        <br />
        <a
          href={PAYPAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="footer.secondary_button"
          className="inline-flex items-center gap-2 text-cream/40 hover:text-cream transition-colors text-xs mb-4"
          style={{ color: "oklch(0.78 0.16 85 / 0.60)" }}
        >
          <CreditCard size={12} />
          Pay Here Now
        </a>

        {/* Visitor counter */}
        {!visitorQuery.isLoading && (
          <p className="text-cream/25 text-xs mb-3 flex items-center justify-center gap-1">
            <Eye size={11} />
            {Number(visitorQuery.data ?? 0).toLocaleString()} visitors
          </p>
        )}

        <p className="text-cream/30 text-xs mt-1">
          © {year} Misssta Kenny. Built with ♥ using{" "}
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose-light transition-colors"
            style={{ color: "oklch(0.65 0.18 15 / 0.60)" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const { actor, isFetching } = useActor();
  const isAdminRoute = window.location.pathname === "/admin";
  const visitRecorded = useRef(false);

  // Record visit once on mount when actor is ready
  const recordMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.recordVisit();
    },
  });

  const recordMutateRef = useRef(recordMutation.mutate);
  recordMutateRef.current = recordMutation.mutate;

  useEffect(() => {
    if (actor && !isFetching && !isAdminRoute && !visitRecorded.current) {
      visitRecorded.current = true;
      recordMutateRef.current();
    }
  }, [actor, isFetching, isAdminRoute]);

  if (isAdminRoute) {
    return <AdminPage />;
  }

  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Support />
        <Testimonials />
        <VisitorStats />
        <PaySection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
