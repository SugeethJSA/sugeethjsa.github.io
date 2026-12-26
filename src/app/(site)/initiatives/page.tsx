import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";

export const metadata: Metadata = {
  title: "Initiatives | Sugeeth Jayaraj S A",
};

export default function Page() {
  return <Desktop app="projects" arg="initiatives" />;
}
