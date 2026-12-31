import { shareCard, shareSize } from "@/app/shareCard";

export const size = shareSize;
export const contentType = "image/png";

export default function WorkImage() {
  return shareCard({ title: "Nine projects", line: "Machine learning, data pipelines and apps", background: "#FBC98B" });
}
