import { notFound } from 'next/navigation';

// Any address no other page answers. It lands here, and not on the built-in
// 404, so that the page keeps the header, footer and language.
export default function UnknownPage() {
  notFound();
}
