import { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Target,
  TrendingUp,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { SkillGap } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  ProgressBar,
  SectionHeading,
  Skeleton,
  SkillChip,
  StatCard,
} from '../../components/ui';
import { SkillDemandChart } from '../../components/charts';
import JobCard from '../../components/JobCard';

export default function CandidateSkillGapPage() {
  const [data, setData] = useState<SkillGap | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .skillGap()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not build your skill gap report.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-96" />
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
        <Skeleton className="mt-6 h-80" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Skill gap unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  const maxDemand = data.topMissingSkills.reduce((max, item) => Math.max(max, item.demand), 1);

  return (
    <div>
      <PageHeader
        eyebrow="Skill gap"
        title="What the market asks for — and what you already have"
        description="Demand is counted from the required skills of currently open roles, compared with the skills detected in your primary resume."
        actions={
          <ButtonLink to="/candidate/jobs" variant="secondary" size="md">
            <Briefcase className="h-4 w-4" aria-hidden />
            Browse matching roles
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Open roles analysed"
          value={data.jobsAnalyzed}
          hint={`${data.totalOpenJobs} currently open in total`}
          icon={<Briefcase className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Your detected skills"
          value={data.candidateSkills.length}
          hint="From your primary resume"
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Skills to consider"
          value={data.topMissingSkills.length}
          hint="Most requested skills you are missing"
          icon={<Target className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <SectionHeading
            title="Demand for skills you are missing"
            description="Amber bars are skills you do not have yet; teal bars are already covered."
          />
          <SkillDemandChart data={data.topMissingSkills} height={300} />
        </Card>

        <Card>
          <SectionHeading title="Your current skill set" description="Detected from your primary resume." />
          {data.candidateSkills.length === 0 ? (
            <EmptyState
              icon={<BookOpen className="h-6 w-6" />}
              title="No skills detected yet"
              description="Upload a resume with a skills section so the parser can extract your strengths."
              action={
                <ButtonLink to="/candidate/resumes" variant="secondary" size="sm">
                  Manage resumes
                </ButtonLink>
              }
            />
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {data.candidateSkills.map((skill) => (
                <SkillChip key={skill} tone="matched">
                  {skill}
                </SkillChip>
              ))}
            </div>
          )}
        </Card>
      </div>

      <section className="mt-6">
        <SectionHeading
          title="Skill-by-skill breakdown"
          description="Learning resources are general starting points, not endorsements."
        />
        {data.topMissingSkills.length === 0 ? (
          <div className="flex items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-sm text-brand-800">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
            Your resume covers every required skill appearing in the open roles we analysed.
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {data.topMissingSkills.map((skill) => (
              <Card key={skill.skill} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-ink-950">{skill.skill}</p>
                    <p className="text-xs text-ink-500">{skill.category}</p>
                  </div>
                  <Badge tone={skill.hasSkill ? 'brand' : 'accent'}>
                    {skill.hasSkill ? 'You have it' : `${skill.demand} role${skill.demand === 1 ? '' : 's'}`}
                  </Badge>
                </div>
                <ProgressBar
                  className="mt-3"
                  value={(skill.demand / maxDemand) * 100}
                  barClassName={skill.hasSkill ? 'bg-brand-500' : 'bg-accent-400'}
                />
                <a
                  href={skill.learningResource}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand-700 hover:underline"
                >
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden />
                  Learning resource
                </a>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="mt-8">
        <SectionHeading
          title="Roles where you already match well"
          description="Ranked by required-skill overlap with your primary resume."
          action={
            <ButtonLink to="/candidate/jobs" variant="secondary" size="sm">
              See all roles
            </ButtonLink>
          }
        />
        {data.recommendedJobs.length === 0 ? (
          <EmptyState
            icon={<Briefcase className="h-6 w-6" />}
            title="No open roles to recommend yet"
            description="Once recruiters publish open roles, your strongest matches will appear here."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.recommendedJobs.map((item) => (
              <JobCard
                key={item.job.id}
                job={item.job}
                match={item.match}
                applied={item.applied}
                showScore
                to={`/candidate/jobs/${item.job.id}`}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
