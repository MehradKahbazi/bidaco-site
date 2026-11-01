import { Heart, Send, UserRound } from "lucide-react";

const socialLinks = [
  { title: "تلگرام", href: "#", Icon: Send },
  { title: "اینستاگرام", href: "#", Icon: Heart },
  { title: "لینکدین", href: "#", Icon: UserRound },
];

export default function SocialLinks() {
  return (
    <div className="flex gap-2">
      {socialLinks.map(({ title, href, Icon }) => (
        <a
          key={title}
          href={href}
          aria-label={title}
          className="grid size-6 place-items-center rounded-full bg-[#214f44]"
        >
          <Icon size={13} />
        </a>
      ))}
    </div>
  );
}
