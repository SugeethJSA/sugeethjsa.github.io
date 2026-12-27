import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";

export const metadata: Metadata = {
  title: "About Site & Changelog | Sugeeth Jayaraj S A",
};

export default function Page() {
  return <Desktop app="site" />;
}
