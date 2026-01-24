import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  Lock,
  Database,
  Users,
  AlertTriangle,
  FileText,
} from "lucide-react";

const PrivacyPolicy: FC = () => {
  const navigate = useNavigate();
  const sections = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Information We Collect",
      id: "collect",
      content: (
        <>
          <p className="text-zinc-400 mb-4">
            Lite Chat collects only the minimum data required for basic
            functionality.
          </p>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-zinc-200 mb-2">
                a. Account Information
              </h4>
              <p className="text-zinc-400 mb-2">
                When you sign up, we may collect:
              </p>
              <ul className="list-disc list-inside space-y-1 text-zinc-400 ml-4">
                <li>Username</li>
                <li>Email address</li>
                <li>Password (stored in hashed form)</li>
              </ul>
              <p className="text-zinc-500 text-sm mt-2 italic">
                Passwords are not stored in plain text.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-200 mb-2">
                b. Chat Messages
              </h4>
              <ul className="list-disc list-inside space-y-1 text-zinc-400 ml-4">
                <li>Messages sent between users are stored on the server</li>
                <li>Messages are not end-to-end encrypted</li>
                <li>
                  Messages may be stored in plaintext or standard server-side
                  format
                </li>
              </ul>
              <div className="mt-3 p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-orange-300">
                  Do not share sensitive or personal information through Lite
                  Chat.
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-200 mb-2">
                c. Technical & Usage Data
              </h4>
              <p className="text-zinc-400 mb-2">
                We may automatically collect limited technical data such as:
              </p>
              <ul className="list-disc list-inside space-y-1 text-zinc-400 ml-4">
                <li>IP address</li>
                <li>Browser type</li>
                <li>Device information</li>
                <li>Timestamps of requests</li>
              </ul>
              <p className="text-zinc-400 mt-3 mb-1">This data is used for:</p>
              <ul className="list-disc list-inside space-y-1 text-zinc-400 ml-4">
                <li>Debugging</li>
                <li>Security</li>
                <li>Performance monitoring</li>
              </ul>
            </div>
          </div>
        </>
      ),
    },
    {
      icon: <Database className="w-5 h-5" />,
      title: "How We Use Your Information",
      id: "usage",
      content: (
        <>
          <p className="text-zinc-400 mb-3">We use collected data only to:</p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>Provide chat functionality</li>
            <li>Authenticate users</li>
            <li>Maintain and improve the application</li>
            <li>Monitor abuse, bugs, or technical issues</li>
          </ul>
          <p className="text-zinc-400 mb-2">We do not:</p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
            <li>Sell user data</li>
            <li>Use data for advertising</li>
            <li>Track users across websites</li>
          </ul>
        </>
      ),
    },
    {
      icon: <Lock className="w-5 h-5" />,
      title: "Data Storage & Hosting",
      id: "storage",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            Lite Chat is hosted using third-party infrastructure:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>
              <span className="font-medium text-zinc-300">Frontend:</span>{" "}
              Vercel
            </li>
            <li>
              <span className="font-medium text-zinc-300">Backend:</span> Fly.io
            </li>
          </ul>
          <p className="text-zinc-400">
            Your data may be stored and processed on servers managed by these
            providers. Their own privacy policies apply to infrastructure-level
            data handling.
          </p>
        </>
      ),
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Data Sharing",
      id: "sharing",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            We do not share your personal data with third parties, except:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
            <li>When required by law</li>
            <li>To protect the security or integrity of the service</li>
          </ul>
        </>
      ),
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Data Security",
      id: "security",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            We take reasonable measures to protect your data, including:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>Password hashing</li>
            <li>Secure communication (HTTPS)</li>
          </ul>
          <p className="text-zinc-400 mb-2">However:</p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>Lite Chat is a non-commercial portfolio project</li>
            <li>No system is fully secure</li>
            <li>We cannot guarantee absolute data security</li>
          </ul>
          <p className="text-zinc-300 font-medium">
            Use the service at your own discretion.
          </p>
        </>
      ),
    },
  ];

  const additionalSections = [
    {
      title: "Data Retention",
      content: (
        <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
          <li>Account and message data may be stored indefinitely</li>
          <li>Data may be deleted at any time without notice</li>
          <li>We are not obligated to retain or recover data</li>
        </ul>
      ),
    },
    {
      title: "User Responsibilities",
      content: (
        <>
          <p className="text-zinc-400 mb-2">
            By using Lite Chat, you agree that:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
            <li>You will not use the service for illegal activities</li>
            <li>You will not send harmful, abusive, or sensitive content</li>
            <li>You understand messages are not encrypted end-to-end</li>
          </ul>
        </>
      ),
    },
    {
      title: "Children's Privacy",
      content: (
        <p className="text-zinc-400">
          Lite Chat is not intended for users under 13 years old. We do not
          knowingly collect data from children.
        </p>
      ),
    },
    {
      title: "Changes to This Policy",
      content: (
        <p className="text-zinc-400">
          This Privacy Policy may be updated at any time. Continued use of the
          service means acceptance of any changes.
        </p>
      ),
    },
    {
      title: "Contact",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            If you have questions about this Privacy Policy, you may contact:
          </p>
          <div className="bg-zinc-800/50 rounded-lg p-4 border border-zinc-700">
            <p className="text-zinc-300">
              <span className="font-semibold">Developer:</span> Abdullah Bin
              Omar Chowdhury
            </p>
            <p className="text-zinc-300">
              <span className="font-semibold">Project:</span> Lite Chat
            </p>
            <p className="text-zinc-300">
              <span className="font-semibold">Contact:</span>{" "}
              <a
                href="mailto:contact@example.com"
                className="text-orange-500 hover:text-orange-400 underline"
              >
                your@email.com
              </a>
            </p>
          </div>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Noise texture overlay */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Header */}
      <header className="relative border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-4xl mx-auto px-6 py-16">
        {/* Page Title */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-600/10 border border-orange-600/30 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-orange-500" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">
              Privacy Policy
            </h1>
          </div>
          <p className="text-zinc-400 text-lg mb-4">
            Lite Chat ("we", "our", "us") is a personal portfolio project
            developed to demonstrate web application functionality. This Privacy
            Policy explains how information is collected, used, and handled when
            you use Lite Chat.
          </p>
          <div className="flex gap-4 text-sm text-zinc-500">
            <div>
              <span className="font-semibold">Effective Date:</span> January 24,
              2026
            </div>
            <div>
              <span className="font-semibold">Last Updated:</span> January 24,
              2026
            </div>
          </div>
          <div className="mt-4 p-4 bg-zinc-800/30 border border-zinc-700 rounded-lg">
            <p className="text-sm text-zinc-300">
              By using Lite Chat, you agree to the practices described in this
              policy.
            </p>
          </div>
        </div>

        {/* Main Sections */}
        <div className="space-y-8 mb-12">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-20">
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange-600/10 border border-orange-600/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    {section.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-zinc-100 mb-1">
                      {index + 1}. {section.title}
                    </h2>
                  </div>
                </div>
                <div className="ml-13">{section.content}</div>
              </div>
            </section>
          ))}
        </div>

        {/* Additional Sections */}
        <div className="space-y-6">
          {additionalSections.map((section, index) => (
            <section
              key={index}
              className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-6"
            >
              <h2 className="text-lg font-bold text-zinc-100 mb-3">
                {sections.length + index + 1}. {section.title}
              </h2>
              {section.content}
            </section>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12 pt-8 border-t border-zinc-800">
          <div className="text-center">
            <p className="text-zinc-500 text-sm">
              This privacy policy is part of the Lite Chat portfolio project.
            </p>
            <p className="text-zinc-600 text-xs mt-2">
              For the best experience, please review this policy periodically
              for updates.
            </p>
          </div>
        </div>
      </main>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-orange-600 hover:bg-orange-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
        aria-label="Back to top"
      >
        <ArrowLeft className="w-5 h-5 rotate-90" />
      </button>
    </div>
  );
};

export default PrivacyPolicy;
