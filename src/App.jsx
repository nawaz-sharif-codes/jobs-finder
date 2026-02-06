import React from "react";
import Card from "./components/Card";

const App = () => {
  const jobs = [
    {
      companyLogo: { logoId: "company-logo", logoClass: "fa-brands fa-amazon" },
      companyName: "Amazon",
      publishedDate: "5 days ago",
      jobTitle: "Senior UI/UX Designer",
      jobContract: "Part-Time",
      jobPosition: "Senior Level",
      salary: "$120/hr",
      jobLocation: "Mumbai,India",
    },
    {
      companyLogo: { logoId: "company-logo", logoClass: "fa-brands fa-google" },
      companyName: "Google",
      publishedDate: "2 days ago",
      jobTitle: "Senior Software Designer",
      jobContract: "Part-Time",
      jobPosition: "Senior Level",
      salary: "$180/hr",
      jobLocation: "Delhi,India",
    },
    {
      companyLogo: { logoId: "company-logo", logoClass: "fa-brands fa-apple" },
      companyName: "Apple",
      publishedDate: "Just now",
      jobTitle: "Senior Cloud Architect",
      jobContract: "Full-Time",
      jobPosition: "Senior Level",
      salary: "$220/hr",
      jobLocation: "Hyderabad,India",
    },
    {
      companyLogo: { logoId: "company-logo", logoClass: "fa-brands fa-aws" },
      companyName: "Amazon Web Service",
      publishedDate: "1 day ago",
      jobTitle: "Cloud Tech Lead",
      jobContract: "Full-Time",
      jobPosition: "Senior Level",
      salary: "$320/hr",
      jobLocation: "Pune,India",
    },
    {
      companyLogo: {
        logoId: "company-logo",
        logoClass: "fa-brands fa-atlassian",
      },
      companyName: "Attlasian",
      publishedDate: "10 days ago",
      jobTitle: "Senior Software Engineer",
      jobContract: "Part-Time",
      jobPosition: "Senior Level",
      salary: "$190/hr",
      jobLocation: "Hyderabade,India",
    },
    {
      companyLogo: {
        logoId: "company-logo",
        logoClass: "fa-brands fa-bitcoin",
      },
      companyName: "Bitcoin",
      publishedDate: "15 days ago",
      jobTitle: "Senior Frontend Developer",
      jobContract: "Full-Time",
      jobPosition: "Senior Level",
      salary: "$180/hr",
      jobLocation: "Bangalore,India",
    },
    {
      companyLogo: {
        logoId: "company-logo",
        logoClass: "fa-brands fa-cloudflare",
      },
      companyName: "Cloudflare",
      publishedDate: "3 days ago",
      jobTitle: "Senior Backend Developer",
      jobContract: "Full-Time",
      jobPosition: "Senior Level",
      salary: "$220/hr",
      jobLocation: "Hyderabad,India",
    },
    {
      companyLogo: {
        logoId: "company-logo",
        logoClass: "fa-brands fa-cc-stripe",
      },
      companyName: "Stripe",
      publishedDate: "2 days ago",
      jobTitle: "Lead - Backend Engineer",
      jobContract: "Full-Time",
      jobPosition: "Senior Level",
      salary: "$520/hr",
      jobLocation: "Bangalore,India",
    },
  ];
  return (
      <div className="parent">
        {jobs.map((job, index) => (
          <Card key={index} job={job} />
        ))}
      </div>
  );
};

export default App;
