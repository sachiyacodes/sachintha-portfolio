import { shareCard, shareSize } from "@/app/shareCard";

export const size = shareSize;
export const contentType = "image/png";

export default function ContactImage() {
  return shareCard({ title: "Say hello.", line: "Open to internships, collaborations and new projects", background: "#FBC98B" });
}
