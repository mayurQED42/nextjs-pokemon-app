
import Link from "next/link";

export const metadata = {
  title: "Pokemon App",
  description: "Pokemon Listing App using Next.js App Router"
};

async function PokemonSidebar() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data = await res.json();

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {data.results.map((p: any) => (
        <li key={p.name}>
          <Link href={`/pokemon/${p.name}`}>{p.name}</Link>
        </li>
      ))}
    </ul>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", height: "100vh" }}>
          <aside style={{ width: "250px", borderRight: "1px solid #ddd", padding: "1rem", overflowY: "auto" }}>
            <h3>Pokemon</h3>
            <PokemonSidebar />
          </aside>
          <main style={{ flex: 1, padding: "1rem" }}>{children}</main>
        </div>
      </body>
    </html>
  );
}
