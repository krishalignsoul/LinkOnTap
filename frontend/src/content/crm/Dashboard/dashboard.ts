export interface OverviewStat {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: "up" | "neutral";
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  category: "Scan" | "Share" | "Enquiry" | "Note";
}

export interface EnquiryRow {
  id: string;
  name: string;
  email: string;
  topic: string;
  status: "New" | "In Progress" | "Resolved";
  receivedAt: string;
}

export interface BreakdownItem {
  label: string;
  value: string;
  percent: number;
}

export const crmOverviewContent = {
  pageTitle: "Overview",
  greeting: "Welcome back, Admin",
  subtitle: "Here’s a snapshot of your LinkOnTap contacts, scans, and enquiries.",
  stats: [
    {
      id: "total-contacts",
      label: "Total Contacts",
      value: "1,248",
      change: "+12.4% this month",
      trend: "up",
    },
    {
      id: "cards-scanned",
      label: "Cards Scanned",
      value: "842",
      change: "+8.1% this month",
      trend: "up",
    },
    {
      id: "digital-shares",
      label: "Digital Card Shares",
      value: "516",
      change: "+18.6% this month",
      trend: "up",
    },
    {
      id: "open-enquiries",
      label: "Open Enquiries",
      value: "14",
      change: "3 awaiting reply",
      trend: "neutral",
    },
  ] as readonly OverviewStat[],
  activityHeading: "Recent Activity",
  activity: [
    {
      id: "act-1",
      title: "Paper business card scanned",
      description: "Saved contact for Priya Nair (Design Studio) with label New Client.",
      time: "12 mins ago",
      category: "Scan",
    },
    {
      id: "act-2",
      title: "Business QR card shared",
      description: "Opened in browser and saved to phone contacts in one tap.",
      time: "48 mins ago",
      category: "Share",
    },
    {
      id: "act-3",
      title: "New contact enquiry received",
      description: "Rohan Mehta submitted a question about Business & Partnerships.",
      time: "2 hours ago",
      category: "Enquiry",
    },
    {
      id: "act-4",
      title: "Meeting note added",
      description: "Follow-up reminder logged for Elena Morales after Summit 2026.",
      time: "4 hours ago",
      category: "Note",
    },
    {
      id: "act-5",
      title: "Personal digital card updated",
      description: "Phone number and role refreshed without changing QR code.",
      time: "Yesterday",
      category: "Share",
    },
  ] as readonly ActivityItem[],
  breakdownHeading: "Contact Sources",
  breakdownSubtitle: "Share of saved contacts by capture method",
  breakdown: [
    { label: "Paper Card Scans", value: "842", percent: 67 },
    { label: "Business QR Shares", value: "312", percent: 25 },
    { label: "Personal QR Shares", value: "94", percent: 8 },
  ] as readonly BreakdownItem[],
  enquiriesHeading: "Recent Enquiries",
  enquiriesSubtitle: "Latest messages from the Contact Us form (static preview)",
  enquiries: [
    {
      id: "enq-1",
      name: "Rohan Mehta",
      email: "rohan@example.com",
      topic: "Business & Partnerships",
      status: "New",
      receivedAt: "2 hours ago",
    },
    {
      id: "enq-2",
      name: "Clara Jensen",
      email: "clara@example.com",
      topic: "App Support",
      status: "In Progress",
      receivedAt: "5 hours ago",
    },
    {
      id: "enq-3",
      name: "Daniel Okafor",
      email: "daniel@example.com",
      topic: "Feedback & Feature Ideas",
      status: "Resolved",
      receivedAt: "Yesterday",
    },
    {
      id: "enq-4",
      name: "Mei Lin",
      email: "mei@example.com",
      topic: "General Enquiry",
      status: "Resolved",
      receivedAt: "2 days ago",
    },
  ] as readonly EnquiryRow[],
} as const;
