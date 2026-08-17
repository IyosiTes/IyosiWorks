export interface Project {
  number: string;
  name: string;
  description: string;
  stack: string;
  github: string;
  live?: string;
  page: string;
}

export const projects: Project[] = [
  {
    number: "01",
    name: "MEKWERAB",
    description:
      "E-commerce and community platform built around a Django REST API and modern React frontend.",
    stack: "Django / DRF / PostgreSQL / React / TypeScript",
    github: "https://github.com/IyosiTes/Mek",
    live: "https://mekwerab.vercel.app/community",
     page: "/work/mekwerab",
  },

  {
    number: "02",
    name: "MOVIE INFORMATION RETRIEVAL",
    description:
      "Information Retrieval system implementing Boolean Retrieval, TF-IDF, inverted indexing, stemming, and cosine similarity.",
    stack: "Python / NLTK / Scikit-learn",
    github: "https://github.com/IyosiTes/MovieIR",
    page: "https://github.com/IyosiTes/MovieIR",
  },

  {
    number: "03",
    name: "TODO LIST MANAGER",
    description:
      "C++ console application for task management with file persistence and core data-handling concepts.",
    stack: "C++ / File Handling",
    github: "https://github.com/IyosiTes/ToDo-List",
    page: "https://github.com/IyosiTes/ToDo-List",
  },
];