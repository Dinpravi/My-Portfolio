import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-sm text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>{site.name} · {site.location}</p>
        <a href="#top" className="hover:text-text">Back to top</a>
      </div>
    </footer>
  );
}
