import { socialMedia } from "../assets/data/socialMedia";
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";

export default function SocialMedia() {
  return (
    <section className="mb-7">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 text-center">
        Connect
      </h2>
      <div className="grid grid-cols-2 gap-2.5">
        {socialMedia.map((social) => (
          <SocialMediaBadge key={social.socialName} {...social} />
        ))}
      </div>
    </section>
  );
}

function SocialMediaBadge({ socialName, socialURL }) {
  return (
    <a
      href={socialURL}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-slate-50 hover:bg-slate-900 hover:text-white border border-slate-200/80 hover:border-slate-900 text-slate-700 text-sm font-medium transition-all duration-200"
    >
      <SocialMediaIcon socialName={socialName} />
      {socialName}
    </a>
  );
}

function SocialMediaIcon({ socialName }) {
  switch (socialName.toLowerCase()) {
    case "instagram":
      return <FaInstagram />;
    case "threads":
      return <FaThreads />;
    case "github":
      return <FaGithub />;
    case "linkedin":
      return <FaLinkedin />;
    default:
      break;
  }
}
