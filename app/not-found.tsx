import Link from "next/link";
import { PageHead } from "@/components/parts";

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found" lead="This link doesn’t lead anywhere. The chargers are still where you’d expect." />
      <section className="section wrap"><Link href="/products" className="btn btn-dark">See the chargers</Link></section>
    </>
  );
}
