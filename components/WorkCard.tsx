import Image from "next/image";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { Work } from "@/lib/works";

interface WorkCardProps {
  readonly work: Work;
  readonly featured?: boolean;
}

export default function WorkCard({ work, featured = false }: WorkCardProps) {
  return (
    <article>
      <Card className={`project-card${featured ? " project-card-featured" : ""}`} height="100%">
        <div className="work-thumb-wrap">
          <Image
            src={work.imageSrc}
            alt={work.imageAlt}
            width={work.imageWidth ?? 1200}
            height={work.imageHeight ?? 630}
            className="work-thumb"
          />
        </div>
        <ul className="work-tags" aria-label="タグ">
          {work.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Heading level={4} className="text-xl font-bold">
          <span className="project-name">{work.name}</span>
        </Heading>
        <Text as="p" type="inherit" display="block" className="work-summary">
          {work.summary}
        </Text>
        <HStack gap={4} className="mt-5 font-mono text-sm">
          {/* どのカードも「遊ぶ →」「GitHub →」で同じ名前になるので、label で作品名と新しいタブで開くことを足す。
              矢印を別の span に分けると字形が変わるため、子要素は分けない。 */}
          <Link
            href={work.liveUrl}
            label={`${work.liveLabel}（${work.name}・新しいタブで開く）`}
            target="_blank"
            rel="noreferrer"
            type="inherit"
            color="accent"
          >
            {work.liveLabel} →
          </Link>
          {work.githubUrl ? (
            <Link
              href={work.githubUrl}
              label={`GitHub（${work.name}・新しいタブで開く）`}
              target="_blank"
              rel="noreferrer"
              type="inherit"
              color="accent"
            >
              GitHub →
            </Link>
          ) : null}
        </HStack>
      </Card>
    </article>
  );
}
