import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    await prisma.job.deleteMany();
    await prisma.job.createMany({
        data: [
            {
                title: "Frontend Developer",
                company: "TechCorp",
                location: "Remote",
                type: "Full-time",
                salaryRange: "₹8LPA",
                requiredSkills: JSON.stringify(["React", "Next.js", "Tailwind CSS", "TypeScript"]),
                description: "Join our core team to build beautiful UI components for our SaaS platform. Perfect for freshers.",
            },
            {
                title: "Data Analyst Associate",
                company: "DataWiz Solutions",
                location: "Remote",
                type: "Full-time",
                salaryRange: "₹4LPA - ₹6LPA",
                requiredSkills: JSON.stringify(["Python", "SQL", "Excel", "Data Analysis", "Communication"]),
                description: "Analyze user behaviors and generate insightful reports using SQL and Python. Entry-level role.",
            }
        ]
    });
    console.log("Seeded jobs");
}

main().finally(() => prisma.$disconnect());
