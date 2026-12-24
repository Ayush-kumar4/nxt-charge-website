import Link from "next/link";
import { PageHead } from "@/components/parts";

export default function NotFound() {
  return (
    <>
      <PageHead here="Not found" title={<>Page <em className="script">not found</em></>} lead="This link doesn’t lead anywhere. The chargers are still where you’d expect." />
      <section className="section wrap"><div className="btns"><Link href="/" className="btn btn-dark">Back to home</Link><Link href="/products" className="link">See the chargers</Link></div></section>
    </>
  );
}
