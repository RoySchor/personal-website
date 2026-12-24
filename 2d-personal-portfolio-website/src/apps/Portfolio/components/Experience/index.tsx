import React from "react";

import "./styles.css";
import justworksImg from "../../../../assets/portfolio-assets/justworks-experience-img.webp";
import ResumeBox from "../ResumeBox/ResumeBox";

interface Job {
  company: string;
  role: string;
  team?: string;
  location?: string;
  period: string;
  description?: string;
  bullets: string[];
}

const jobs: Job[] = [
  {
    company: "Justworks",
    role: "Full-Stack Software Engineer",
    team: "Payroll Tax Unit",
    location: "New York, NY",
    period: "July 2024 - Present",
    description:
      "Building payroll, compliance, and money-movement systems supporting $30B+ in annual payroll volume across 15,000+ businesses globally.",
    bullets: [
      "Architecting a multi-agent AI system to deliver validated tax and compliance explanations for historical and projected paychecks, leveraging RAG, structured outputs, and automated LLM evaluations.",
      "Developing the company's first MCP server for business operations, connecting AI agents to select internal tools.",
      "Modernizing payroll infrastructure by unifying orchestration across three domestic and international payroll systems through Temporal.",
      "Designed and delivered a Power of Attorney (POA) document automation workflow, saving 11,000+ operational hours and ~$300K annually.",
      "Architected a State Unemployment Insurance (SUI) rate management platform supporting 300,000+ customer tax rates and $50M+ in annual revenue.",
      "Engineered secure payroll integrations across 8+ microservices supporting 50M+ weekly API requests.",
    ],
  },
  {
    company: "Justworks",
    role: "Software Engineer Intern",
    team: "Benefits Billing Team",
    location: "New York, NY",
    period: "June 2023 - August 2023",
    bullets: [
      "Solved pertinent issues facing internal customers scoped to front-end, back-end, and test bench.",
      "Designed and delivered a Temporal-based internal tool adopted by 4+ teams to access customer-critical data asynchronously processed through Kafka.",
    ],
  },
  {
    company: "Justworks",
    role: "Software Engineer Intern",
    team: "Employer Risk Team",
    location: "New York, NY",
    period: "June 2022 - August 2022",
    bullets: [
      "Revamped a legacy production script into a dynamic front-end Workers' Compensation tool that was integrated with the back-end.",
      "Organized two company-wide panels and led two engineering hackathons.",
    ],
  },
];

const Experience: React.FC = () => {
  return (
    <div className="content-section experience-section">
      <ResumeBox />

      <h1 className="section-header">Experience</h1>

      <img src={justworksImg} alt="Justworks" className="justworks-image" />

      <div className="experience-list">
        {jobs.map((job, index) => (
          <div key={index} className="experience-card">
            <div className="job-header">
              <div className="job-title-row">
                <h2 className="job-company">{job.company}</h2>
                <span className="job-period">{job.period}</span>
              </div>
              <div className="job-role-row">
                <h3 className="job-role">
                  {job.role} {job.team && <span className="job-team">| {job.team}</span>}
                </h3>
                {job.location && <span className="job-location">{job.location}</span>}
              </div>
            </div>

            {job.description && <p className="job-description">{job.description}</p>}

            <ul className="job-bullets">
              {job.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
