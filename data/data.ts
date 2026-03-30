

export interface StatCard {
  id: string;
  label: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  iconType: "users" | "artists" | "events" | "bookings" | "revenue";
  iconBg: string;
  iconColor: string;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
}

export interface BookingDataPoint {
  month: string;
  bookings: number;
}

export interface RecentBooking {
  id: string;
  client: string;
  artist: string;
  status: "Completed" | "Pending";
}

export interface ArtistApplication {
  name: string;
  category: string;
  status: "Pending" | "Approved";
}

export interface User {
  userId: string;
  name: string;
  email: string;
  phone: string;
  role: "Client" | "Artist" | "Admin";
  status: "Active" | "Inactive";
  joinDate: string;
}

export interface NavItem {
  label: string;
  href: string;
  iconType: "dashboard" | "users" | "artists" | "events" | "bookings" | "settings";
}



export const sidebarNav: NavItem[] = [
  { label: "Dashboard", href: "/", iconType: "dashboard" },
  { label: "Users", href: "/users", iconType: "users" },
  { label: "Artists", href: "/artists", iconType: "artists" },
  { label: "Events", href: "/events", iconType: "events" },
  { label: "Bookings", href: "/bookings", iconType: "bookings" },
  { label: "Settings", href: "/settings", iconType: "settings" },
];


export const statsCards: StatCard[] = [
  {
    id: "total-users",
    label: "Total Users",
    value: "2,847",
    change: "+12.5% from last month",
    changeType: "positive",
    iconType: "users",
    iconBg: "#EDE9FE",
    iconColor: "#7C3AED",
  },
  {
    id: "active-artists",
    label: "Active Artists",
    value: "342",
    change: "+8.2% from last month",
    changeType: "positive",
    iconType: "artists",
    iconBg: "#EDE9FE",
    iconColor: "#7C3AED",
  },
  {
    id: "total-events",
    label: "Total Events",
    value: "1,205",
    change: "+15.3% from last month",
    changeType: "positive",
    iconType: "events",
    iconBg: "#DBEAFE",
    iconColor: "#3B82F6",
  },
  {
    id: "bookings",
    label: "Bookings",
    value: "892",
    change: "+5.1% from last month",
    changeType: "positive",
    iconType: "bookings",
    iconBg: "#EDE9FE",
    iconColor: "#7C3AED",
  },
  {
    id: "revenue",
    label: "Revenue",
    value: "£123K",
    change: "+23.1% from last month",
    changeType: "positive",
    iconType: "revenue",
    iconBg: "#FEF3C7",
    iconColor: "#F59E0B",
  },
];


export const monthlyRevenue: RevenueDataPoint[] = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 15000 },
  { month: "Mar", revenue: 18000 },
  { month: "Apr", revenue: 25000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 24000 },
];


export const eventBookings: BookingDataPoint[] = [
  { month: "Jan", bookings: 45 },
  { month: "Feb", bookings: 48 },
  { month: "Mar", bookings: 42 },
  { month: "Apr", bookings: 55 },
  { month: "May", bookings: 60 },
  { month: "Jun", bookings: 72 },
];


export const recentBookings: RecentBooking[] = [
  { id: "BK-1001", client: "Sarah Johnson", artist: "The Neotones", status: "Completed" },
  { id: "BK-1002", client: "Michael Chen", artist: "Forever Diamonds", status: "Pending" },
  { id: "BK-1003", client: "Emma Wilson", artist: "Jazz Quartet", status: "Completed" },
  { id: "BK-1004", client: "James Brown", artist: "Rock Band", status: "Pending" },
];


export const artistApplications: ArtistApplication[] = [
  { name: "The Electric Dreams", category: "Rock Band", status: "Pending" },
  { name: "Classical Strings", category: "Classical", status: "Pending" },
  { name: "DJ Soundwave", category: "DJ", status: "Approved" },
];


export const users: User[] = [
  {
    userId: "USR-1001",
    name: "Sarah Johnson",
    email: "sarah@email.com",
    phone: "+44 7700 900001",
    role: "Client",
    status: "Active",
    joinDate: "2025-11-15",
  },
  {
    userId: "USR-1002",
    name: "Michael Chen",
    email: "michael@email.com",
    phone: "+44 7700 900002",
    role: "Artist",
    status: "Active",
    joinDate: "2025-10-22",
  },
  {
    userId: "USR-1003",
    name: "Emma Wilson",
    email: "emma@email.com",
    phone: "+44 7700 900003",
    role: "Client",
    status: "Active",
    joinDate: "2025-12-19",
  },
  {
    userId: "USR-1004",
    name: "James Brown",
    email: "james@email.com",
    phone: "+44 7700 900004",
    role: "Admin",
    status: "Active",
    joinDate: "2024-09-10",
  },
  {
    userId: "USR-1005",
    name: "Lisa Anderson",
    email: "lisa@email.com",
    phone: "+44 7700 900005",
    role: "Client",
    status: "Inactive",
    joinDate: "2025-08-05",
  },
  {
    userId: "USR-1006",
    name: "David Miller",
    email: "david.m@email.com",
    phone: "+44 7700 900006",
    role: "Artist",
    status: "Active",
    joinDate: "2025-11-30",
  },
  {
    userId: "USR-1007",
    name: "Sophie Taylor",
    email: "sophie@email.com",
    phone: "+44 7700 900007",
    role: "Client",
    status: "Active",
    joinDate: "2025-12-12",
  },
  {
    userId: "USR-1008",
    name: "Robert Davis",
    email: "robert.d@email.com",
    phone: "+44 7700 900008",
    role: "Artist",
    status: "Inactive",
    joinDate: "2025-07-20",
  },
];
