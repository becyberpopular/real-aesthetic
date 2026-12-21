import { createFileRoute } from "@tanstack/react-router";
import { pageHead, type HeadData } from "@/site/head";
import FormsPage from "@/site/forms/FormsPage";
import head from "@/site/forms/head.json";

export const Route = createFileRoute("/forms")({
  head: () => pageHead(head as HeadData),
  component: FormsPage,
});
