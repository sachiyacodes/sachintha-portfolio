import { shareCard, shareSize } from "@/app/shareCard";

export const size = shareSize;
export const contentType = "image/png";

export default function ResumeImage() {
  return shareCard({ title: "Résumé", line: "Data science undergraduate at KDU and founder of 94X", background: "#FBC98B" });
}
