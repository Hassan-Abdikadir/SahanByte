export type UserRole =
  | "SUPER_ADMIN"
  | "ADMIN"
  | "EDITOR"
  | "SALES_MANAGER"
  | "HR_MANAGER";

export type PublishStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type InquiryStatus = "NEW" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export type QuoteStatus = "PENDING" | "SENT" | "APPROVED" | "REJECTED";

export type ApplicationStatus =
  | "RECEIVED"
  | "REVIEWING"
  | "SHORTLISTED"
  | "REJECTED"
  | "HIRED";
