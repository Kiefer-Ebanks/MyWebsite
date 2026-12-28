import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="project-page wrap">
        <h1 className="display">Page not found</h1>
        <Link href="/" className="button">
          Go to the home page
        </Link>
      </main>
    </>
  );
}
