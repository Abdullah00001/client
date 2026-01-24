import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  UserCheck,
  MessageSquare,
  ShieldAlert,
  Database,
  Code,
  Server,
  AlertTriangle,
  Scale,
} from "lucide-react";

const TermsAndConditions: FC = () => {
  const navigate = useNavigate();
  const sections = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Nature of the Service",
      id: "nature",
      content: (
        <>
          <p className="text-zinc-400 mb-3">Lite Chat is:</p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>A personal portfolio project</li>
            <li>Provided "as is" and "as available"</li>
            <li>
              Not intended for production, commercial, or mission-critical use
            </li>
          </ul>
          <p className="text-zinc-300 font-medium">
            The service may be modified, suspended, or discontinued at any time
            without notice.
          </p>
        </>
      ),
    },
    {
      icon: <UserCheck className="w-5 h-5" />,
      title: "Eligibility",
      id: "eligibility",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            By using Lite Chat, you confirm that:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
            <li>You are at least 13 years old</li>
            <li>You have the legal capacity to agree to these terms</li>
          </ul>
        </>
      ),
    },
    {
      icon: <UserCheck className="w-5 h-5" />,
      title: "User Accounts",
      id: "accounts",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            To use Lite Chat, you must create an account.
          </p>
          <div className="space-y-4">
            <div>
              <p className="text-zinc-300 font-medium mb-2">
                You are responsible for:
              </p>
              <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
                <li>Keeping your login credentials secure</li>
                <li>All activity performed under your account</li>
              </ul>
            </div>
            <div>
              <p className="text-zinc-300 font-medium mb-2">
                The developer is not responsible for:
              </p>
              <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
                <li>Unauthorized access due to user negligence</li>
                <li>Lost, stolen, or compromised credentials</li>
              </ul>
            </div>
          </div>
        </>
      ),
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: "Chat Messages & Content",
      id: "content",
      content: (
        <>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-zinc-200 mb-2">
                a. Message Storage
              </h4>
              <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
                <li>Messages are stored on the server</li>
                <li>Messages are not end-to-end encrypted</li>
                <li>
                  Messages may be readable by the system for maintenance or
                  moderation purposes
                </li>
              </ul>
              <div className="mt-3 p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-orange-300">
                  Do not send sensitive, confidential, or personal information.
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-200 mb-2">
                b. User Content Responsibility
              </h4>
              <p className="text-zinc-400 mb-2">
                You are solely responsible for any content you send, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-3">
                <li>Messages</li>
                <li>Text</li>
                <li>Links</li>
              </ul>
              <p className="text-zinc-400">
                Lite Chat does not verify, endorse, or monitor user content in
                real time.
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      icon: <ShieldAlert className="w-5 h-5" />,
      title: "Prohibited Use",
      id: "prohibited",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            You agree not to use Lite Chat for:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>Illegal activities</li>
            <li>Harassment, abuse, or hate speech</li>
            <li>Spamming or unsolicited messages</li>
            <li>
              Attempting to hack, exploit, or reverse-engineer the service
            </li>
            <li>Sharing malware or malicious links</li>
          </ul>
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <p className="text-red-300 font-medium mb-2">
              Violation of these rules may result in:
            </p>
            <ul className="list-disc list-inside space-y-1 text-red-300/90 ml-4">
              <li>Account suspension</li>
              <li>Account deletion</li>
              <li>Blocking access without notice</li>
            </ul>
          </div>
        </>
      ),
    },
    {
      icon: <Database className="w-5 h-5" />,
      title: "Data Loss & Service Availability",
      id: "availability",
      content: (
        <>
          <p className="text-zinc-400 mb-3">Lite Chat does not guarantee:</p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>Continuous uptime</li>
            <li>Message delivery</li>
            <li>Data persistence</li>
          </ul>
          <p className="text-zinc-400 mb-2">
            Data (including accounts and messages) may be:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>Modified</li>
            <li>Deleted</li>
            <li>Lost</li>
          </ul>
          <p className="text-zinc-300 font-medium">
            The developer is not liable for any loss of data.
          </p>
        </>
      ),
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "Intellectual Property",
      id: "ip",
      content: (
        <>
          <p className="text-zinc-400 mb-2">All rights to:</p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>The Lite Chat name</li>
            <li>Application code</li>
            <li>Design and interface</li>
          </ul>
          <p className="text-zinc-400 mb-3">Belong to the developer.</p>
          <p className="text-zinc-400 mb-2">You may not:</p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
            <li>Copy</li>
            <li>Modify</li>
            <li>Redistribute</li>
            <li>Sell any part of the application without permission</li>
          </ul>
        </>
      ),
    },
    {
      icon: <Server className="w-5 h-5" />,
      title: "Third-Party Services",
      id: "third-party",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            Lite Chat uses third-party platforms for hosting:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4 mb-4">
            <li>Vercel</li>
            <li>Fly.io</li>
          </ul>
          <p className="text-zinc-400">
            The developer is not responsible for outages, failures, or data
            handling performed by these services.
          </p>
        </>
      ),
    },
    {
      icon: <AlertTriangle className="w-5 h-5" />,
      title: "Limitation of Liability",
      id: "liability",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            To the maximum extent permitted by law:
          </p>
          <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4 mb-4">
            <p className="text-zinc-300 font-medium mb-2">
              The developer shall not be liable for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
              <li>Data loss</li>
              <li>Security breaches</li>
              <li>Service interruptions</li>
              <li>User-generated content</li>
              <li>
                Any direct or indirect damages arising from use of the service
              </li>
            </ul>
          </div>
          <p className="text-orange-400 font-semibold">
            Use Lite Chat at your own risk.
          </p>
        </>
      ),
    },
  ];

  const additionalSections = [
    {
      title: "Termination",
      content: (
        <>
          <p className="text-zinc-400 mb-2">
            The developer reserves the right to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-400 ml-4">
            <li>Suspend or terminate access at any time</li>
            <li>Delete accounts or data without notice or explanation</li>
          </ul>
        </>
      ),
    },
    {
      title: "Changes to Terms",
      content: (
        <p className="text-zinc-400">
          These Terms & Conditions may be updated at any time. Continued use of
          Lite Chat means acceptance of the updated terms.
        </p>
      ),
    },
    {
      title: "Governing Law",
      content: (
        <p className="text-zinc-400">
          These Terms shall be governed by applicable local laws, without regard
          to conflict of law principles.
        </p>
      ),
    },
    {
      title: "Contact",
      content: (
        <>
          <p className="text-zinc-400 mb-3">
            For questions regarding these Terms:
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
              <Scale className="w-6 h-6 text-orange-500" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">
              Terms & Conditions
            </h1>
          </div>
          <p className="text-zinc-400 text-lg mb-4">
            Welcome to Lite Chat. Lite Chat is a personal, non-commercial
            portfolio project developed to demonstrate web application
            functionality.
          </p>
          <div className="flex gap-4 text-sm text-zinc-500 mb-4">
            <div>
              <span className="font-semibold">Effective Date:</span> January 24,
              2026
            </div>
            <div>
              <span className="font-semibold">Last Updated:</span> January 24,
              2026
            </div>
          </div>
          <div className="p-4 bg-zinc-800/30 border border-zinc-700 rounded-lg">
            <p className="text-sm text-zinc-300">
              By accessing or using Lite Chat, you agree to be bound by these
              Terms & Conditions. If you do not agree, please do not use the
              service.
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
              These terms and conditions are part of the Lite Chat portfolio
              project.
            </p>
            <p className="text-zinc-600 text-xs mt-2">
              For the best experience, please review these terms periodically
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

export default TermsAndConditions;
