import Image from "next/image";
import Link from "next/link";
import { getAllProducts, getFeaturedProducts } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const all = getAllProducts();

  return (
    <div>
      {/* Hero: reemplaza el texto e imagen por los de tu marca */}
      <section className="relative isolate overflow-hidden border-b border-line text-paper">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80"
            alt=""
            fill
            priority
            sizes="100vw"
            className="animate-hero-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/20" />
        </div>

        <div className="container-content py-24 md:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Nueva colección
          </p>
          <h1 className="mt-5 max-w-2xl font-display text-5xl font-bold leading-[1.05] md:text-6xl">
            Hecho para durar.
            <br /> Hecho para ti.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-paper/85">
            Cada pieza se produce en lotes pequeños, con materiales
            seleccionados y un control de calidad riguroso. No vendemos
            productos: respaldamos cada uno de ellos.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#destacados"
              className="inline-block rounded-sm bg-paper px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-paper/90"
            >
              Ver productos
            </Link>
            <Link
              href="#destacados"
              className="inline-block rounded-sm border border-paper/40 px-7 py-3.5 text-sm font-semibold text-paper transition hover:border-paper hover:bg-paper/10"
            >
              Nuestra historia
            </Link>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 border-t border-paper/20 pt-8 sm:grid-cols-4">
            {[
              ["+10 años", "de trayectoria"],
              ["Garantía", "de por vida"],
              ["24-48h", "envío nacional"],
              ["Pago", "100% seguro"],
            ].map(([kicker, label]) => (
              <div key={kicker}>
                <dt className="font-display text-lg font-bold text-paper">
                  {kicker}
                </dt>
                <dd className="text-xs uppercase tracking-wide text-paper/70">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {featured.length > 0 && (
        <section id="destacados" className="container-content py-16">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl">Destacados</h2>
            <Link href="/categoria/todos" className="text-sm text-ink/60 hover:text-ink">
              Ver todo →
            </Link>
          </div>
          <ProductGrid products={featured} />
        </section>
      )}

      <section className="container-content py-16">
        <h2 className="mb-8 font-display text-2xl">Todos los productos</h2>
        <ProductGrid products={all} />
      </section>
    </div>
  );
}
