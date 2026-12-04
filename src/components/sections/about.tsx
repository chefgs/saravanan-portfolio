import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const keyHighlights = [
    "Cloud Automation", "Leadership", "Technical Writing", "CI/CD",
    "Infrastructure as Code (IaC)", "Team Management", "Platform Engineering", "DevOps",
    "Sovereign AI", "Fractional CTO", "Technology Advisory", "Software System Architecture",
    "AI-Built App Security & Compliance"
];

const enterpriseExperience = [
    "Wipro",
    "Accenture",
    "CapGemini",
    "HCL Technologies",
    "InfraCloud Technologies",
];

const timeline = [
    {
        role: "Founder",
        company: "CloudEngine Labs®",
        period: "2023 – Present",
        description: "Leading a technology startup providing DevOps cloud consulting for product startups, focusing on accelerating delivery and reliability through automation and platform engineering."
    },
    {
        role: "Self-Employed Consultant & Writer",
        company: "Freelance",
        period: "2019 – Present",
        description: "Offering expertise in cloud technology, DevOps, infrastructure automation, and creating organic SEO-optimized technical content for product companies."
    },
    {
        role: "DevOps Architect & Engineer",
        company: "Various (Microsoft, InfraCloud, Wipro)",
        period: "2020 – 2023",
        description: "Architected and implemented DevOps strategies, specializing in IaC, CI/CD, and multi-cloud environments for large-scale enterprises."
    },
    {
        role: "Previous Roles",
        company: "Accenture, HCL, Capgemini, Wipro",
        period: "2005 – 2019",
        description: "Progressed through various technical roles, from C++ developer to cloud automation architect, building a strong foundation in enterprise software development and infrastructure management."
    }
];

const AboutSection = () => {
    return (
        <section id="about" className="py-16 md:py-24 bg-card">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">About Me</h2>
                </div>
                <div className="grid gap-12 md:grid-cols-2">
                    <div className="space-y-6">
                        <p className="text-muted-foreground leading-relaxed text-justify">
                            I started out writing C++ at Wipro 20 years ago. Today I design Sovereign AI infrastructure for regulated industries, and help engineering teams adopt AI without losing the good habits that got them here.
                        </p>
                        <p className="text-muted-foreground leading-relaxed text-justify">
                            Along the way I worked at Wipro, Accenture, Capgemini, HCL Technologies and InfraCloud, moving from application developer to cloud architect. The goal stayed the same throughout: make complex systems reliable, secure and easy to audit. In 2023 I founded CloudEngine Labs.
                        </p>
                        <p className="text-muted-foreground leading-relaxed text-justify">
                            Over the last 18 months I’ve also built more than 50 production applications with seven AI coding tools. They’re all on GitHub, with real databases, authentication, CI/CD pipelines and end-to-end UI tests. These are working products, not prototypes.
                        </p>
                        <p className="text-muted-foreground leading-relaxed text-justify">
                            I also run AI Engineering Circle, a community &amp; co-working group for tech practitioners and AI enthusiasts, rated 4.9 on Luma. I started it because the best way to learn &amp; share where AI fits in real engineering is to discuss it with others.
                        </p>
                        <p className="text-muted-foreground leading-relaxed text-justify">
                            I’ve been an AWS Community Builder since 2021, and was a HashiCorp Ambassador from 2023 to 2025. The case studies below are real work with real numbers. If you’d like to talk, you can book time with me on Topmate.
                        </p>
                        <Card className="bg-background">
                            <CardHeader>
                                <CardTitle className="text-foreground">Top Skills</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {keyHighlights.map(skill => (
                                        <Badge key={skill} variant="secondary">{skill}</Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="bg-background">
                            <CardHeader>
                                <CardTitle className="text-foreground">Enterprise Experience</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {enterpriseExperience.map((company) => (
                                        <div
                                            key={company}
                                            className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-sm"
                                        >
                                            {company}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-foreground">Career Journey</h3>
                        {timeline.map((item, index) => (
                             <div key={index} className="flex gap-4">
                                 <div className="flex flex-col items-center">
                                     <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20">
                                         <Briefcase className="h-4 w-4 text-accent" />
                                     </div>
                                     {index < timeline.length - 1 && <div className="w-px flex-grow bg-border" />}
                                 </div>
                                 <div className="pb-8">
                                     <p className="font-semibold text-foreground">{item.role} @ {item.company}</p>
                                     <p className="text-sm text-muted-foreground">{item.period}</p>
                                     <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                                 </div>
                             </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
