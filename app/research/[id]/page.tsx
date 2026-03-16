import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const paper = await db.researchPaper.findFirst({
    where: { id, published: true },
    select: { title: true },
  });

  return {
    title: paper ? `${paper.title} | Research` : 'Research',
  };
}

export default async function ResearchDetailPage({ params }: PageProps) {
  const { id } = await params;
  const paper = await db.researchPaper.findFirst({
    where: { id, published: true },
    include: { contentTypes: true, sourceUrls: true },
  });

  if (!paper) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8f9fa] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex items-center text-[13px] font-medium text-black">
          <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2">Our work</span>
          <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
          <Link href="/research" className="mx-2 text-black hover:text-[var(--primary-red)]">
            Research and Insights
          </Link>
          <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2 text-[var(--primary-red)]">{paper.title}</span>
        </div>

        <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[var(--primary-red)]">
                {paper.policyInsight || 'Research Paper'}
              </p>
              <h1 className="mt-2 text-3xl font-bold uppercase tracking-tight text-black md:text-4xl">
                {paper.title}
              </h1>
            </div>

            <a
              href={`/api/public/research/${paper.id}/download`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#ff6b62] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#e05a52]"
            >
              Download PDF
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#666]">
            <div className="flex items-center gap-2">
              <Image src="/Icons/calendar.svg" alt="Date" width={12} height={12} />
              <span>{paper.date}</span>
            </div>
            {paper.comments ? (
              <div className="flex items-center gap-2">
                <Image src="/Icons/message.svg" alt="Comments" width={12} height={12} />
                <span>{paper.comments}</span>
              </div>
            ) : null}
          </div>

          {paper.contentTypes.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {paper.contentTypes.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex rounded-full bg-[#fdecea] px-3 py-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#a53c2f]"
                >
                  {item.contentType.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-8 space-y-5 text-[15px] leading-8 text-[#333]">
            {paper.summary ? <p>{paper.summary}</p> : null}
            <p>{paper.description}</p>
          </div>

          {paper.sourceUrls.length > 0 ? (
            <section className="mt-8 border-t border-gray-200 pt-6">
              <h2 className="text-lg font-bold text-black">Source Links</h2>
              <ul className="mt-3 space-y-2">
                {paper.sourceUrls.map((source) => (
                  <li key={source.id}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-[#0f62fe] underline-offset-2 hover:underline"
                    >
                      {source.url}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>
      </div>
    </main>
  );
}