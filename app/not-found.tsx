import Link from "next/link";
export default function NotFound() { return <main className="wrap not-found"><p className="section-index">404 — PAGE NOT FOUND</p><h1>That page isn’t<br/><em>in this dataset.</em></h1><Link className="button button-primary" href="/">Return home</Link></main>; }
