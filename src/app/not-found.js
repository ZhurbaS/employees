import Link from 'next/link';

export default function pageNotFound() {
  return (
    <div>
      <h1>404, page not found.</h1>
      <Link href="/">Back home</Link>
    </div>
  );
}
