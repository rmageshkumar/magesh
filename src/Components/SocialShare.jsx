import { motion } from "framer-motion";
import {
  FaXTwitter,
  FaLinkedin,
  FaFacebook,
  FaReddit,
  FaLink,
  FaWhatsapp,
} from "react-icons/fa6";
import toast from "react-hot-toast";

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Link copied to clipboard!");
  } catch {
    toast.error("Failed to copy link");
  }
};

const ShareButton = ({ platform, url, title, description }) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedDesc = encodeURIComponent(description);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    reddit: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
  };

  const icons = {
    twitter: FaXTwitter,
    linkedin: FaLinkedin,
    facebook: FaFacebook,
    reddit: FaReddit,
    whatsapp: FaWhatsapp,
  };

  const labels = {
    twitter: "Share on X",
    linkedin: "Share on LinkedIn",
    facebook: "Share on Facebook",
    reddit: "Share on Reddit",
    whatsapp: "Share on WhatsApp",
  };

  const Icon = icons[platform];

  if (!Icon) return null;

  return (
    <motion.a
      href={shareLinks[platform]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={labels[platform]}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm"
      onClick={(e) => {
        e.preventDefault();
        window.open(
          shareLinks[platform],
          "share",
          "width=600,height=400,toolbar=0,menubar=0",
        );
      }}
    >
      <Icon className="w-4 h-4" />
    </motion.a>
  );
};

const SocialShare = ({
  url = "https://technoread.net/",
  title = "Check out Mageshkumar Rajendiran - Senior AEM Frontend Developer & UI Lead",
  description = "Senior AEM Frontend Developer with 14+ years of experience in AEM, React, and enterprise frontend development.",
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col items-center gap-3 ${className}`}
    >
      <p className="text-sm text-neutral-400 font-medium tracking-wide">
        SHARE THIS PAGE
      </p>
      <div className="flex items-center gap-2">
        <ShareButton
          platform="linkedin"
          url={url}
          title={title}
          description={description}
        />
        <ShareButton
          platform="twitter"
          url={url}
          title={title}
          description={description}
        />
        <ShareButton
          platform="facebook"
          url={url}
          title={title}
          description={description}
        />
        <ShareButton
          platform="reddit"
          url={url}
          title={title}
          description={description}
        />
        <ShareButton
          platform="whatsapp"
          url={url}
          title={title}
          description={description}
        />
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Copy link"
          onClick={() => copyToClipboard(url)}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm"
        >
          <FaLink className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SocialShare;
