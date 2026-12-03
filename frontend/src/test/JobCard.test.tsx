import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import JobCard from '../components/JobCard';
import type { JobSummary, MatchResponse } from '../lib/types';

const job: JobSummary = {
  id: 12,
  title: 'Senior Java Engineer',
  companyName: 'Northstar Labs',
  companyLogoUrl: null,
  location: 'Bengaluru',
  employmentType: 'FULL_TIME',
  workMode: 'HYBRID',
  status: 'OPEN',
  minExperience: 3,
  maxExperience: 6,
  salaryMin: 1_800_000,
  salaryMax: 2_600_000,
  currency: 'INR',
  postedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  requiredSkills: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Docker'],
  applicantCount: 3,
};

const match: MatchResponse = {
  score: 60,
  requiredSkills: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Docker'],
  matchedSkills: ['Java', 'Spring Boot', 'PostgreSQL'],
  missingSkills: ['Kafka', 'Docker'],
  additionalSkills: ['React'],
  suggestedSkills: ['Kafka', 'Docker'],
  explanation: 'Rule-based overlap of required skills.',
};

function renderCard(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('JobCard', () => {
  it('renders the job summary and links to the detail route', () => {
    renderCard(<JobCard job={job} to="/jobs/12" />);

    expect(screen.getByRole('heading', { name: 'Senior Java Engineer' })).toBeInTheDocument();
    expect(screen.getByText('Northstar Labs')).toBeInTheDocument();
    expect(screen.getByText(/Bengaluru/)).toBeInTheDocument();
    expect(screen.getByText(/Full-time · Hybrid/)).toBeInTheDocument();
    expect(screen.getByText('3–6 years')).toBeInTheDocument();
    expect(screen.getByText(/3 applicants/)).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/jobs/12');
  });

  it('caps visible skills and shows the remaining count', () => {
    renderCard(<JobCard job={job} to="/jobs/12" />);

    expect(screen.getByText('Java')).toBeInTheDocument();
    expect(screen.getByText('+1')).toBeInTheDocument();
    expect(screen.queryByText('Docker')).not.toBeInTheDocument();
  });

  it('shows an applied badge without a match score', () => {
    renderCard(<JobCard job={job} to="/jobs/12" applied />);
    expect(screen.getByText('Applied')).toBeInTheDocument();
  });

  it('renders the real match score and the matched skill count', () => {
    renderCard(<JobCard job={job} to="/jobs/12" match={match} showScore />);

    const matchedLine = screen.getByText(/of 5 required skills matched/);
    expect(matchedLine).toHaveTextContent('3 of 5 required skills matched');
    expect(screen.queryByText('Applied')).not.toBeInTheDocument();
  });
});
