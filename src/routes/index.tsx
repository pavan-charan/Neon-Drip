import { createFileRoute } from "@tanstack/react-router";
import Landing from "@/components/site/Landing";
import { NeonCursor } from "@/components/site/Cursor";
import { LoadingScreen, ScrollProgress } from "@/components/site/Chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neon Drip — Websites That Turn Visitors Into Customers" },
      { name: "description", content: "Premium digital agency building high-converting landing pages, SaaS products and web apps for ambitious teams." },
      { property: "og:title", content: "Neon Drip — Premium Digital Agency" },
      { property: "og:description", content: "Landing pages, SaaS products and web experiences engineered to convert." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <NeonCursor />
      <Landing />
    </>
  );
}
