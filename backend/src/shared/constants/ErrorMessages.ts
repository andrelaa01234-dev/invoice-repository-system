export const ERROR_MESSAGES = {
  AUTH: {
    INVALID_TOKEN: "Invalid or expired authentication token.",
    UNAUTHORIZED: "Unauthorized access.",
    USER_NOT_FOUND: "User not found.",
    INVALID_CREDENTIALS: "Invalid email or password.",
  },
  INVOICE: {
    NOT_FOUND: "Invoice not found.",
    INVALID_DATA: "Invalid invoice data provided.",
    CREATION_FAILED: "Failed to create invoice.",
  },
  PAYMENT: {
    NOT_FOUND: "Payment record not found.",
    INVALID_AMOUNT: "Payment amount must be positive.",
    INVOICE_NOT_MATCHED: "Payment does not match the invoice.",
  },
  GENERAL: {
    SERVER_ERROR: "Internal server error.",
    BAD_REQUEST: "Bad request.",
  },
};
