export type AdminLead = {
  id: string;
  createdAt: string;
  status: "NEW" | "CONTACTED" | "IN_PROGRESS" | "DONE" | "CANCELLED";
  name: string | null;
  contact: string | null;
  category: string;
  deadline: string | null;
  budget: string | null;
  detail: string;
  source: string;
};

export type AdminTestimonial = {
  id: string;
  createdAt: string;
  clientName: string;
  role: string | null;
  content: string;
  rating: number;
  photoUrl: string | null;
  published: boolean;
  source: string;
};

export type AdminReviewRequest = {
  id: string;
  createdAt: string;
  token: string;
  clientName: string;
  contact: string;
  channel: string;
  message: string;
  status: "PENDING" | "SENT" | "REPLIED" | "CANCELLED";
  sentAt: string | null;
  respondedAt: string | null;
  notes: string | null;
};

export type AdminPortfolioItem = {
  id: string;
  createdAt: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string | null;
  points: string[];
  featured: boolean;
  active: boolean;
};

export type AdminBotPromo = {
  id: string;
  message: string;
  ctaUrl: string | null;
  enabled: boolean;
  updatedAt: string;
};

export type AdminBotAdmin = {
  chatId: string;
  label: string | null;
  createdAt: string;
};

export type AdminBotSettings = {
  promo: AdminBotPromo;
  subscriberCount: number;
  admins: AdminBotAdmin[];
  effectiveAdmins: string[];
  status: {
    tokenConfigured: boolean;
    chatIdConfigured: boolean;
    adminChatCount: number;
    siteUrl: string;
  };
};
