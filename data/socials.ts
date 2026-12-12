// The links shown on /links (one link for every bio).
// Change a URL here and the page follows; nothing else needs editing.
export interface Social {
  id: "youtube" | "facebook" | "instagram" | "tiktok";
  name: string;
  handle: string;
  url: string;
  cta: string;
  color: string;
}

export const socials: Social[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@robin.devkota",
    url: "https://www.instagram.com/robin.devkota/",
    cta: "Follow",
    color: "#e1306c",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "Robin Devkota",
    url: "https://www.facebook.com/robin.devkota.2025",
    cta: "Follow",
    color: "#1877f2",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "शून्य",
    url: "https://www.youtube.com/@sunyaYT-v1t",
    cta: "Subscribe",
    color: "#ff0033",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@robin.devkota",
    url: "https://www.tiktok.com/@robin.devkota",
    cta: "Follow",
    color: "#25f4ee",
  },
];
