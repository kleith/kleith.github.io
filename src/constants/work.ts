type Work = {
  id: string;
  from: string;
  to?: string;
};

export const WORK_EXPERIENCE = [
  {
    id: "ueno",
    from: "01-2024",
  },
  {
    id: "capicua",
    from: "10-2021",
    to: "11-2023",
  },
  {
    id: "santander",
    from: "12-2019",
    to: "10-2021",
  },
  {
    id: "w3",
    from: "12-2013",
    to: "12-2019",
  },
  {
    id: "gameloft",
    from: "09-2012",
    to: "12-2013",
  },
] as const satisfies readonly Work[];
