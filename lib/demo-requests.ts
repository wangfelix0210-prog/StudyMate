import records from '../demo-data/requests.json';

export type DemoRequest = {
  id: string;
  name: string;
  email: string;
  course: string;
  days: string;
  time: string;
  style: string;
  location: string;
  createdAt: string;
  status: string;
};

// Public fictional fixtures. They never enter the real request database.
export function makeDemoRequests(): DemoRequest[] {
  const status:Record<string,string>={'待匹配':'Pending','已匹配':'Matched','已预约':'Booked','已到场':'Attended'};
  return records.map((row) => ({ ...row, name:row.name.replace('演示学生','Sample student'), status:status[row.status]||row.status }));
}
