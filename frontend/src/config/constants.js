/**
 * Centralized Environment Variables and Constants
 * All environment variables should be accessed from this file
 */

// API Configuration
export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Azure AD Configuration
export const AZURE_CLIENT_ID = import.meta.env.VITE_AZURE_CLIENT_ID;
export const AZURE_TENANT_ID = import.meta.env.VITE_AZURE_TENANT_ID;
export const AZURE_REDIRECT_URI =
  import.meta.env.VITE_AZURE_REDIRECT_URI || "http://localhost:3000";

// Application Constants
export const APP_NAME = "OGDCL Form Generator";
export const APP_VERSION = "1.0.0";

// Portal Routes
export const PORTALS = {
  ADMIN: "/admin",
  MANAGER: "/manager",
  END_USER: "/submit",
  LOGIN: "/login",
};

// API Endpoints
export const ENDPOINTS = {
  // Forms
  FORMS: "/forms",
  FORMS_BY_ID: (id) => `/forms/${id}`,
  FORMS_CREATE: "/forms",

  // Submissions
  SUBMISSIONS: "/submissions",
  SUBMISSIONS_BY_ID: (id) => `/submissions/${id}`,
  SUBMISSIONS_CREATE: "/submissions",

  // Approvals
  APPROVALS: "/approvals",
  APPROVALS_BY_ID: (id) => `/approvals/${id}`,
  APPROVALS_UPDATE: (id) => `/approvals/${id}`,

  // Users
  USERS: "/users",
  USERS_PROFILE: "/users/profile",
  USERS_BY_ID: (id) => `/users/${id}`,
};

// Form Field Types
export const FIELD_TYPES = {
  TEXT: "text",
  EMAIL: "email",
  NUMBER: "number",
  SELECT: "select",
  CHECKBOX: "checkbox",
  RADIO: "radio",
  TEXTAREA: "textarea",
  DATE: "date",
  FILE: "file",
  SIGNATURE: "signature",
  SECTION: "section",
};

// Form Field Validation Rules
export const VALIDATION_RULES = {
  REQUIRED: "required",
  MIN_LENGTH: "minLength",
  MAX_LENGTH: "maxLength",
  PATTERN: "pattern",
  EMAIL: "email",
  MIN_VALUE: "minValue",
  MAX_VALUE: "maxValue",
};

// User Roles
export const USER_ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  END_USER: "end_user",
};

// Submission Status
export const SUBMISSION_STATUS = {
  DRAFT: "draft",
  SUBMITTED: "submitted",
  PENDING_APPROVAL: "pending_approval",
  APPROVED: "approved",
  REJECTED: "rejected",
  COMPLETED: "completed",
};

// Approval Status
export const APPROVAL_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  ESCALATED: "escalated",
};

// UI Constants
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
};

// Toast Notification Types
export const TOAST_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
  WARNING: "warning",
  INFO: "info",
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  SERVER_ERROR: "Server error. Please try again later.",
  UNAUTHORIZED: "Unauthorized. Please login again.",
  FORBIDDEN: "You don't have permission to access this resource.",
  NOT_FOUND: "Resource not found.",
  VALIDATION_ERROR: "Please check your input and try again.",
  GENERIC_ERROR: "An error occurred. Please try again.",
};

// Success Messages
export const SUCCESS_MESSAGES = {
  FORM_CREATED: "Form created successfully.",
  FORM_UPDATED: "Form updated successfully.",
  FORM_DELETED: "Form deleted successfully.",
  SUBMISSION_CREATED: "Submission created successfully.",
  APPROVAL_UPDATED: "Approval updated successfully.",
};
