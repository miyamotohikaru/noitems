import { concept, faq, forms, legal, site } from "@/lib/lot";
import { FormsSlide } from "./FormsSlide";
import { Reveal } from "./Reveal";

/* 作品名は途中で折らせない。全角空白5個の真ん中で折れると「」だけが行頭に残る */
function LotName() {
  return <span className="whitespace-nowrap">{site.title}</span>;
}

/** ◆ はスマホのときだけ改行する印。文章の中に打つだけで済むようにしてある（globals.css の .mobile-break） */
function lineBreaks(text: string, render: (part: string) => React.ReactNode = (t) => t) {
  return text.split("◆").map((part, i) => (
    <span key={i}>
      {i > 0 && <br className="mobile-break" />}
      {render(part)}
    </span>
  ));
}

/* ［　］で囲まれた未確定の箇所を、目で拾えるようにしておく */
function withPlaceholders(text: string) {
  return text.split(/(［[^］]*］|「　　　　　」)/g).map((part, i) => {
    if (part === site.title) return <LotName key={i} />;
    if (part.startsWith("［"))
      return (
        <span
          key={i}
          title="未確定の項目"
          className="text-ink/52 [border-bottom:1px_dotted_var(--rule-firm)]"
        >
          {part}
        </span>
      );
    return <span key={i}>{part}</span>;
  });
}

function SectionHead({
  children,
  lead,
}: {
  children: React.ReactNode;
  lead?: string;
}) {
  // 見出しに添えていた短い罫は 2026-11-11 ユーザーの指示で外した
  return (
    <Reveal>
      <h2 className="heading">{children}</h2>
      {lead && <p className="prose-jp mt-6 max-w-[var(--measure)]">{lead}</p>}
    </Reveal>
  );
}

export function Concept() {
  return (
    <section id="concept" className="shade-sheet">
      <div className="page py-[var(--gap-major)]">
        <SectionHead>
          {concept.heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </SectionHead>
        {/* 2段に割ると1段26字になり、行末に「ん。」だけが落ちる。単段45字で組む */}
        <div className="mt-12 max-w-[var(--measure)] space-y-9 md:mt-[4.5rem] md:space-y-12">
          {concept.paragraphs.map((block, i) => (
            <Reveal key={i} delay={i * 110}>
              <p className="prose-jp">
                {block.map((line) => (
                  <span key={line} className="block">
                    {lineBreaks(line)}
                  </span>
                ))}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * 変形の連続。
 * 幅を元データの実寸に比例させているので、5点が同じ縮尺で並ぶ。
 * 「用途が決まっていない」は、ここでだけ文章でなく物として示される。
 */
export function Forms() {
  return (
    // PC では、後ろの立体をすりガラス越しにぼんやり見せる（2026-11-25 ユーザー指定。globals.css の .shade-ground）
    <section className="shade-ground">
      <div className="page py-[var(--gap-major)]">
      {/* 添え書き（密に畳まれた塊から…）は 2026-11-25 ユーザーの指示で外した */}
      <SectionHead>{forms.heading}</SectionHead>

      <Reveal delay={120}>
        <FormsSlide>
          {forms.items.map((item) => (
            <li
              key={item.no}
              // flex-grow を実寸に比例させると、並べたときの大小がそのまま実物の比になる
              style={{ flex: `${item.w} 1 0%` }}
              className="flex min-w-[7.5rem] shrink-0 flex-col md:min-w-0 md:shrink"
            >
              {/* 像は上下中央。下の番号（01〜05）は 2026-11-25 ユーザーの指示で外した */}
              <div className="flex flex-1 items-center">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="cutout w-full"
                />
              </div>
            </li>
          ))}
        </FormsSlide>
      </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="details" className="shade-sheet">
      <div className="page pt-[var(--gap-minor)] pb-[var(--gap-major)]">
        <SectionHead>{faq.heading}</SectionHead>
        {/* 罫の右端を組みの右端に揃える（20rem + 3.5rem + 36rem） */}
        <dl className="mt-12 max-w-[59.5rem] border-t border-[var(--rule)] md:mt-[4.5rem]">
          {faq.items.map((item, i) => (
            <Reveal
              key={item.q}
              delay={i * 70}
              className="grid items-baseline gap-3 border-b border-[var(--rule)] py-8 md:grid-cols-[minmax(0,20rem)_minmax(0,36rem)] md:gap-14"
            >
              <dt className="text-[0.9375rem] font-medium leading-[1.95] tracking-[0.05em]">
                {item.q}
              </dt>
              <dd className="prose-jp">
                {item.a.map((line) => (
                  <span key={line} className="block">
                    {lineBreaks(line, withPlaceholders)}
                  </span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--rule)]">
      <div className="page flex flex-col gap-7 py-10 pb-28 md:flex-row md:items-center md:justify-between md:pb-24">
        <div className="flex items-center gap-5">
          <img
            src="/img/kosukuma-line.webp"
            alt="こす・くま"
            width={290}
            height={198}
            loading="lazy"
            decoding="async"
            className="h-auto w-[4.25rem] shrink-0"
          />
          <p className="label">{site.copyright}</p>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
          <nav
            aria-label="規約"
            className="flex flex-col gap-3 md:flex-row md:items-center md:gap-7"
          >
            {legal.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-ul w-fit text-[0.8125rem] font-light tracking-[0.06em] text-ink/78 transition-colors duration-500 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <span className="label-jp">
            {site.lotKind} {site.lotLabel}
          </span>
        </div>
      </div>
    </footer>
  );
}
