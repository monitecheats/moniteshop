import Link from "next/link";
import { cookies } from "next/headers";

export async function Navbar({ t }: { t: Record<string, string> }) {
  const sessionCookie = cookies().get("monite_session");
  const isAuthenticated = Boolean(sessionCookie);

  return (
    <header className="border-b border-border bg-card/60 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold text-primary">
          Monite Shop
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <Link href="/plans" className="hover:text-primary">
            Planos
          </Link>
          <Link href="/termos-de-servico" className="hover:text-primary">
            {t.terms}
          </Link>
          <Link href="/politica-de-privacidade" className="hover:text-primary">
            {t.privacy}
          </Link>
          {isAuthenticated ? (
            <Link href="/dashboard" className="hover:text-primary">
              {t.dashboard}
            </Link>
          ) : (
            <Link href="/auth/login" className="hover:text-primary">
              {t.login}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
