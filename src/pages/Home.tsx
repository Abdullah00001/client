import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Sparkles } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const navigate = useNavigate();
  usePageMeta({ title: "Lite Chat", description: "Welcome to the Home Page" });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast",
      description:
        "Experience real-time messaging with zero lag. Your conversations flow naturally.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Private",
      description:
        "End-to-end encryption keeps your messages safe. Your privacy is our priority.",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Beautifully Simple",
      description:
        "Clean interface, powerful features. Chat without the clutter.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative">
      {/* Animated gradient background */}
      <div
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(251, 146, 60, 0.15), transparent 50%)`,
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-6 flex items-center justify-between max-w-7xl mx-auto">
        <Link to={"/"}>
          <div className="flex items-center gap-2">
            <img
              src="/messenger.png"
              alt="Lite Chat Logo"
              className="w-8 h-8"
            />
            <span
              className="text-2xl font-bold tracking-tight"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              Lite Chat
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <Link to={"/login"}>
            <Button
              variant={"ghost"}
              className="text-gray-300 hover:text-white hover:bg-orange-600"
            >
              Login
            </Button>
          </Link>
          <Button
            onClick={() => navigate("/login")}
            className="bg-orange-600 hover:bg-orange-700 text-white font-medium px-6"
          >
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-20 pb-32 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-8 animate-fade-in"
            style={{
              animationDelay: "0.1s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-orange-300 font-medium">
              Simple. Fast. Secure.
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-7xl md:text-8xl font-bold mb-6 tracking-tight leading-none animate-fade-in"
            style={{
              animationDelay: "0.2s",
              opacity: 0,
              animationFillMode: "forwards",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            Chat without
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600">
              the weight
            </span>
          </h1>

          {/* Subheading */}
          <p
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in"
            style={{
              animationDelay: "0.3s",
              opacity: 0,
              animationFillMode: "forwards",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            A lightweight messaging experience that respects your time and
            privacy. Connect with anyone, anywhere, instantly.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-fade-in"
            style={{
              animationDelay: "0.4s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <Button
              onClick={() => navigate("/login")}
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-6 text-lg group"
            >
              Start Chatting
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant={"secondary"}
              className="border-gray-700 hover:text-white hover:border-gray-600 text-black hover:bg-white/5 px-8 py-6 text-lg"
            >
              Learn More
            </Button>
          </div>

          {/* Hero Image/Chat Preview */}
          <div
            className="relative max-w-4xl mx-auto animate-fade-in"
            style={{
              animationDelay: "0.5s",
              opacity: 0,
              animationFillMode: "forwards",
              transform: `translateY(${scrollY * 0.1}px)`,
            }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl bg-gradient-to-br from-gray-900 to-black">
              {/* Mock chat interface */}
              <div className="bg-gray-900/50 backdrop-blur-sm p-4 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600" />
                  <div>
                    <div className="font-semibold text-sm">Team Chat</div>
                    <div className="text-xs text-gray-500">
                      5 members online
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4 min-h-[400px]">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex-shrink-0" />
                  <div className="bg-gray-800/50 rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
                    <p className="text-sm">
                      Hey team! The new feature is live 🚀
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="bg-orange-600/80 rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs">
                    <p className="text-sm">Awesome work! Testing it now.</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-green-500 flex-shrink-0" />
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500 flex-shrink-0" />
                  <div className="bg-gray-800/50 rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
                    <p className="text-sm">
                      Looks great! Love the UI updates ✨
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-600/20 to-orange-400/20 blur-3xl -z-10" />
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="relative z-10 px-6 py-32 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2
            className="text-5xl font-bold mb-4"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            Why Lite Chat?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We built the chat experience we always wanted. Simple, powerful, and
            respectful of your time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 hover:border-orange-500/50 transition-all duration-300 hover:scale-105"
              style={{
                animationDelay: `${0.6 + index * 0.1}s`,
              }}
            >
              <div className="text-orange-500 mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3
                className="text-2xl font-bold mb-3"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/0 to-orange-400/0 group-hover:from-orange-600/5 group-hover:to-orange-400/5 rounded-2xl transition-all duration-300 -z-10" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-32 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-600 to-orange-700 p-12 md:p-20 text-center">
          <div className="relative z-10">
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              Ready to chat differently?
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Join thousands of users who have already switched to a lighter,
              better chat experience.
            </p>
            <Button
              onClick={() => navigate("/login")}
              size="lg"
              className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8 py-6 text-lg group"
            >
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 border-t border-gray-800 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to={"/"}>
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src="/messenger.png"
                alt="Lite Chat Logo"
                className="w-7 h-7"
              />
              <span className="text-lg font-bold">Lite Chat</span>
            </div>
          </Link>
          <p className="text-gray-500 text-sm">
            © 2026 Lite Chat. Simple messaging for everyone.
          </p>
        </div>
      </footer>
    </div>
  );
}
