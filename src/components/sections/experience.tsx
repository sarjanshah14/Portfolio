import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ExperienceSection = () => {
  return (
    <SectionWrapper
      id="experience"
      className="flex flex-col items-center justify-center min-h-screen py-20 z-10"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="experience"
          title="Experience"
          desc="AI and software internships at eInfochips and Navneet."
          className="mb-12 md:mb-20 mt-0"
        />

        <div className="flex flex-col gap-8 md:gap-12 relative">
          {/* Connector Line - simplified to a subtle border */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-border hidden md:block -translate-x-1/2" />

          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative">
              <ExperienceCard experience={exp} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "bg-card/80 backdrop-blur-sm text-card-foreground border-border",
          "hover:border-primary/20 transition-colors duration-300",
          "shadow-lg dark:shadow-none hover:shadow-xl border-opacity-60"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex flex-col items-center gap-4">
            <div className="space-y-1 text-center">
              <CardTitle className="text-lg md:text-xl font-bold tracking-tight">
                {experience.title}
              </CardTitle>
              <div className="text-sm md:text-base font-medium text-zinc-600 dark:text-muted-foreground">
                {experience.company}
              </div>
              <div className="text-xs text-zinc-500 dark:text-muted-foreground/70">
                {experience.location}
              </div>
            </div>
            <Badge variant="secondary" className="w-fit font-mono text-xs font-normal">
              {experience.startDate} – {experience.endDate}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {experience.work.map((item) => (
            <div key={item.title}>
              <div className="mb-2 flex flex-col md:flex-row md:items-baseline md:justify-between md:gap-4">
                <h3 className="text-sm md:text-base font-semibold">{item.title}</h3>
                <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-muted-foreground/70">
                  {item.period}
                </span>
              </div>
              <ul className="list-disc list-outside ml-4 space-y-2 text-sm md:text-base text-zinc-600 dark:text-muted-foreground leading-relaxed">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-2 text-xs font-normal bg-secondary/30 hover:bg-secondary/50 transition-colors border-transparent"
                >
                  <img
                    src={skill.icon}
                    alt={skill.label}
                    className="w-3.5 h-3.5 object-contain opacity-80"
                  />
                  {skill.label}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ExperienceSection;
