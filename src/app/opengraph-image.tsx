import { shareCard, shareSize } from "@/app/shareCard";

export const size = shareSize;
export const contentType = "image/png";

export default function HomeImage() {
  return shareCard({ title: "Clean data. Tested models. Working software.", line: "Data science undergraduate at KDU and founder of 94X" });
}
