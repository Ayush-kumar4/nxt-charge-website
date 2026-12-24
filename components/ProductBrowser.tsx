"use client";
import { useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "./parts";

const filters = ["All", "AC", "DC", "Universal"] as const;

export function ProductBrowser() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = products.filter((p) => filter === "All" || p.type === filter);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by charging type">
        {filters.map((f) => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
        <span role="status">{shown.length} {shown.length === 1 ? "charger" : "chargers"}</span>
      </div>
      <div className="grid">{shown.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </>
  );
}
