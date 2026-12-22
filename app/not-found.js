import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page prose">
      <h1>This page does not exist</h1>
      <p>Check the address, or <Link href="/dashboard">open the dashboard</Link>.</p>
    </div>
  );
}
