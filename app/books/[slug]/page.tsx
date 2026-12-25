import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BookDetailClient from "../../components/BookDetailClient";
import { books } from "../../data";

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug);
  if (!book) {
    return { title: "Book Not Found — Read Riot" };
  }
  return {
    title: `${book.title} by ${book.author} — Read Riot`,
    description: book.hook,
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug);
  if (!book) {
    notFound();
  }
  return <BookDetailClient book={book} />;
}
