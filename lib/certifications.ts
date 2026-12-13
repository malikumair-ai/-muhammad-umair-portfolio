export type Certification = {
  name: string;
  issuer: string;
  date: string;
  href: string;
};

const certificateBase = "https://github.com/malikumair-ai/Certificates/blob/main";

export const certifications: Certification[] = [
  {
    name: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    date: "Dec 04, 2026",
    href: `${certificateBase}/DataAnalyticsEssentials.pdf`,
  },
  {
    name: "Data Science Essentials with Python",
    issuer: "Cisco Networking Academy",
    date: "Sep 22, 2026",
    href: `${certificateBase}/DataScienceEssentialswithPython.pdf`,
  },
  {
    name: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "Dec 24, 2024",
    href: `${certificateBase}/PythonEssentials1.pdf`,
  },
  {
    name: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    date: "Dec 10, 2026",
    href: `${certificateBase}/PythonEssentials2.pdf`,
  },
];
