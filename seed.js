const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    await prisma.job.deleteMany();
    await prisma.job.createMany({
        data: [
            {
                title: "Frontend Developer Intern",
                company: "TechCorp India",
                location: "Bangalore",
                type: "Internship",
                salaryRange: "₹15,000 - ₹25,000 / month",
                requiredSkills: JSON.stringify(["React", "JavaScript", "HTML/CSS", "Tailwind"]),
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
            },
            {
                title: "Junior Backend Engineer",
                company: "CloudSync",
                location: "Pune",
                type: "Full-time",
                salaryRange: "₹5LPA - ₹8LPA",
                requiredSkills: JSON.stringify(["Node.js", "Express", "MongoDB", "REST APIs", "TypeScript"]),
                description: "Help scale our microservices architecture.",
            },
            {
                title: "UI/UX Designer Trainee",
                company: "Designify",
                location: "Delhi NCR",
                type: "Internship",
                salaryRange: "₹10,000 / month",
                requiredSkills: JSON.stringify(["Figma", "Wireframing", "Prototyping", "User Research"]),
                description: "Assist senior designers in creating mobile app interfaces with a Gen-Z aesthetic.",
            },
            {
                title: "Software Engineer Fresher",
                company: "FinTech Org",
                location: "Mumbai",
                type: "Full-time",
                salaryRange: "₹6LPA - ₹10LPA",
                requiredSkills: JSON.stringify(["Java", "Spring Boot", "SQL", "Problem Solving"]),
                description: "Backend role focusing on high-volume payment processing systems.",
            }
        ]
    });
    console.log("Seeded successfully");
}

main().catch(console.error).finally(() => prisma.$disconnect());
