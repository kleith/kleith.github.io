import { Trans, useTranslation } from "react-i18next";
import type { ParseKeys } from "i18next";

import { Badge } from "@/components/ui/Badge/Badge";
import { Timeline } from "@/components/ui/Timeline/Timeline";
import { Tooltip } from "@/components/ui/Tooltip/Tooltip";
import { WORK_EXPERIENCE } from "@/constants/work";
import { formatWorkDate, getWorkDuration } from "@/utils/date";

import {
  Container,
  EducationEntryHeader,
  EducationItem,
  EducationList,
  Heading,
  Section,
  Text,
  TimelineDescription,
  TimelineTitle,
} from "./MainContent.styles";

export function MainContent() {
  const { t, i18n } = useTranslation();

  const jobs = t("jobs", { returnObjects: true });
  const educations = t("educations", { returnObjects: true });

  return (
    <Container>
      <Section aria-label='Profile'>
        <Heading>{t("profile")}</Heading>
        <Text>
          <Trans i18nKey='aboutMe' />
        </Text>
      </Section>

      <Section aria-label='Experience'>
        <Heading>{t("experience")}</Heading>
        <Timeline
          items={jobs.map((job, index) => {
            const work = WORK_EXPERIENCE.find(({ id }) => id === job.id);

            if (!work) {
              throw new Error(`Missing work experience dates for "${job.id}".`);
            }

            const endDate = "to" in work ? work.to : undefined;
            const duration = getWorkDuration(work.from, endDate);
            const durationLabel = [
              ...(duration.years > 0
                ? [`${duration.years} ${t(duration.years === 1 ? "year" : "years")}`]
                : []),
              ...(duration.months > 0 || duration.years === 0
                ? [`${duration.months} ${t(duration.months === 1 ? "month" : "months")}`]
                : []),
            ].join(" ");

            return {
              id: work.id,
              title: (
                <>
                  <TimelineTitle>
                    <Trans i18nKey={`jobs.${index}.position` as ParseKeys} />
                  </TimelineTitle>
                  <Tooltip content={durationLabel}>
                    <Badge color={index === 0 ? "secondary" : "primary"}>
                      {formatWorkDate(work.from, i18n.resolvedLanguage ?? i18n.language)}{" "}
                      {"\u2014"}{" "}
                      {endDate
                        ? formatWorkDate(endDate, i18n.resolvedLanguage ?? i18n.language)
                        : t("present")}
                    </Badge>
                  </Tooltip>
                </>
              ),
              description: (
                <TimelineDescription>
                  <p>
                    <Trans i18nKey={`jobs.${index}.description` as ParseKeys} />
                  </p>
                  <p>
                    <Trans i18nKey={`jobs.${index}.stack` as ParseKeys} />
                  </p>
                  <p>
                    <Trans i18nKey={`jobs.${index}.focus` as ParseKeys} />
                  </p>
                </TimelineDescription>
              ),
            };
          })}
        />
      </Section>

      <Section aria-label='Education'>
        <Heading>{t("education")}</Heading>
        <EducationList>
          {educations.map((education, index) => (
            <EducationItem key={index}>
              <EducationEntryHeader>
                <TimelineTitle>{education.title}</TimelineTitle>
                <Badge color='primary'>{education.date}</Badge>
              </EducationEntryHeader>
              <Text>{education.from}</Text>
            </EducationItem>
          ))}
        </EducationList>
      </Section>
    </Container>
  );
}
