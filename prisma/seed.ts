import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const questions = [
  {
    mode: "IELTS",
    question: "Describe a city you would like to visit in the future and explain why.",
    tags: ["travel", "future"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "Some people think public transport should be free. Discuss both views and give your opinion.",
    tags: ["transport", "opinion"],
    difficulty: "hard"
  },
  {
    mode: "IELTS",
    question: "The charts show energy use in a country between 2000 and 2020. Summarize the main trends.",
    tags: ["chart", "trend"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "People are living longer. What problems does this cause and how can they be solved?",
    tags: ["society", "solution"],
    difficulty: "hard"
  },
  {
    mode: "IELTS",
    question: "Some students prefer online learning, others prefer classroom learning. Discuss both views.",
    tags: ["education", "discussion"],
    difficulty: "easy"
  },
  {
    mode: "IELTS",
    question: "The table compares water usage in three sectors. Summarize the information.",
    tags: ["table", "summary"],
    difficulty: "easy"
  },
  {
    mode: "IELTS",
    question: "Is it better to work for a large company or a small business?",
    tags: ["work", "opinion"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "The map shows changes to a town center. Describe the main changes.",
    tags: ["map", "change"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "Some people think children should learn financial literacy at school. Agree or disagree?",
    tags: ["education", "agree-disagree"],
    difficulty: "hard"
  },
  {
    mode: "IELTS",
    question: "Many museums charge for entry. Do the benefits outweigh the drawbacks?",
    tags: ["culture", "balance"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "Write about a time you solved a difficult problem.",
    tags: ["experience", "narrative"],
    difficulty: "easy"
  },
  {
    mode: "IELTS",
    question: "The graph illustrates unemployment rates by age. Summarize the main features.",
    tags: ["graph", "summary"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "Some people think technology makes life more isolated. Discuss both views.",
    tags: ["technology", "discussion"],
    difficulty: "hard"
  },
  {
    mode: "IELTS",
    question: "Write a report about the most popular hobbies in your country.",
    tags: ["report", "hobbies"],
    difficulty: "easy"
  },
  {
    mode: "IELTS",
    question: "Should governments invest more in public parks? Give reasons.",
    tags: ["government", "opinion"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "The diagram shows the process of recycling plastic bottles. Describe the process.",
    tags: ["process", "diagram"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "Some people prefer to eat at home, others eat out. Discuss both views.",
    tags: ["lifestyle", "discussion"],
    difficulty: "easy"
  },
  {
    mode: "IELTS",
    question: "Do you think university education should be free for everyone?",
    tags: ["education", "opinion"],
    difficulty: "hard"
  },
  {
    mode: "IELTS",
    question: "The pie charts compare sources of electricity in two years. Summarize the key changes.",
    tags: ["pie chart", "summary"],
    difficulty: "medium"
  },
  {
    mode: "IELTS",
    question: "What are the advantages and disadvantages of remote work?",
    tags: ["work", "advantages-disadvantages"],
    difficulty: "medium"
  }
];

async function main() {
  await prisma.mockTestQuestion.createMany({
    data: questions
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
