export const ROUTES = {
  BASE: "/api",

  AUTH: {
    BASE: "/api/auth",
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
    REGISTER_OR_LOGIN: "/api/auth/register-or-login",
  },

  INVOICE: {
    BASE: "/api/invoices",
    CREATE: "/api/invoices",
    BY_ID: (id: string | ":id" = ":id") => `/api/invoices/id/${id}`,
    BY_NUMBER: (num: string | ":number" = ":number") => `/api/invoices/number/${num}`,
    UPDATE: (id: string | ":id" = ":id") => `/api/invoices/${id}`,
    UPDATE_BY_ID: (id: string | ":id" = ":id") => `/api/invoices/${id}`,
    DELETE_BY_ID: (id: string | ":id" = ":id") => `/api/invoices/${id}`,
    ALL_DETAILS_BY_ID: (id: string | ":id" = ":id") => `/api/invoices/all/details/${id}`,
    DOWNLOAD_BY_ID: (id: string | ":id" = ":id") => `/api/invoices/download/${id}`,
    LIST_MINE: "/api/invoices/mine",
  },

  PAYMENT: {
    BASE: "/api/payments",
    CREATE: "/api/payments",
    ALL: "/api/payments/all",
    FOR_INVOICE: (invoiceId: string | ":invoiceId" = ":invoiceId") =>
      `/api/payments/invoice/${invoiceId}`,
    UPDATE_BY_ID: (id: string | ":id" = ":id") => `/api/payments/${id}`,
    DELETE_BY_ID: (id: string | ":id" = ":id") => `/api/payments/${id}`,
  },
} as const;
