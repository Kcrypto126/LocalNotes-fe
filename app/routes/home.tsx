import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "LocalNotes" },
    { name: "description", content: "Discover experiences" },
  ];
}

export default function Home() {
  return <Welcome />;
}
