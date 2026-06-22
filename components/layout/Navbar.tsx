import Link from "next/link";
import Container from "./Container";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/products" className="text-lg font-semibold text-slate-900">
          Product<span className="text-brand-600">Hub</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/products" className="hover:text-slate-900">
            Products
          </Link>
          <Link
            href="/products/new"
            className="rounded-md bg-brand-600 px-3 py-1.5 text-white hover:bg-brand-700"
          >
            Add Product
          </Link>
        </nav>
      </Container>
    </header>
  );
}
