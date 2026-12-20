// The free courses shown on /links. The pages themselves live in public/learn.
export interface Course {
  title: string;
  blurb: string;
  url: string;
}

export const courses: Course[] = [
  {
    title: "How to pick a strong company",
    blurb: "EPS, P/E, P/B, ROE, dividends · English + नेपाली",
    url: "/learn/fundamentals",
  },
];
