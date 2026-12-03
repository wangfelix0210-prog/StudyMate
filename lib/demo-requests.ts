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
  return records.map((row) => ({ ...row }));
}
