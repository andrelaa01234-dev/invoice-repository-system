/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";
import { PaymentApi } from "../api/paymentApi";

export interface Payment {
  id: string;
  invoiceId: string;
  referenceNumber: string;
  amount: number;
  method: string;
  status: string;
  date: string;
}

interface PaymentContextType {
  payments: Payment[];
  setPayments: React.Dispatch<React.SetStateAction<Payment[]>>;
  loading: boolean;
  fetchPayments: () => Promise<void>;
  getPaymentsForInvoice: (invoiceId: string) => Promise<Payment[]>;
  createPayment: (data: any) => Promise<Payment>;
  updatePayment: (id: string, data: Partial<Payment>) => Promise<Payment>;
  deletePayment: (id: string) => Promise<{ success: boolean; message: string }>;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export const PaymentProvider = ({ children }: { children: React.ReactNode }) => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const data: any = await PaymentApi.getAll();
      setPayments(data);
    } finally {
      setLoading(false);
    }
  };

  const getPaymentsForInvoice = async (invoiceId: string): Promise<Payment[]> => {
    try {
      setLoading(true);
      const data: any = await PaymentApi.getOne(invoiceId);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const createPayment = async (data: any): Promise<Payment> => {
    try {
      setLoading(true);
      const created: any = await PaymentApi.create(data);
      setPayments((prev): any => [...prev, created]);
      return created;
    } finally {
      setLoading(false);
    }
  };

  const updatePayment = async (id: string, data: Partial<Payment>) => {
    const updated: any = await PaymentApi.update(id, data);
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    return updated;
  };

  const deletePayment = async (id: string) => {
    const result = await PaymentApi.remove(id);
    if (result.success) {
      setPayments((prev) => prev.filter((p) => p.id !== id));
    }
    return result;
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <PaymentContext.Provider
      value={{
        payments,
        loading,
        fetchPayments,
        getPaymentsForInvoice,
        createPayment,
        updatePayment,
        deletePayment,
        setPayments
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};

export const usePayments = () => {
  const context = useContext(PaymentContext);
  if (!context)
    throw new Error("usePayments must be used within a PaymentProvider");
  return context;
};
