/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";
import { InvoiceApi } from "../api/invoiceApi";

interface Invoice {
  currency: string;
  id: string;
  invoiceNumber: string;
  customerEmail: string;
  totalAmount: number;
  balance: number;
  paymentsCount: number;
  totalPaid: number;
  status: string;
}

interface InvoiceContextType {
  invoices: Invoice[];
  loading: boolean;
  fetchInvoices: () => Promise<void>;
  deleteInvoice: (id: string) => Promise<{ success: boolean; message: string }>;
  editInvoice: (id: string, data: Partial<Invoice>) => Promise<void>;
  createInvoice: (data: any) => Promise<void>;
  getInvoiceById: (id: string) => Promise<Invoice | null>;
}

const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

export const InvoiceProvider = ({ children }: { children: React.ReactNode }) => {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const data = await InvoiceApi.getAll();
      setInvoices(data);
    } finally {
      setLoading(false);
    }
  };

  const getInvoiceById = async (id: string): Promise<Invoice | null> => {
    try {
      setLoading(true);
      return await InvoiceApi.getOne(id) as any;
    } finally {
      setLoading(false);
    }
  };

  const createInvoice = async (data: any): Promise<void> => {
      try {
        setLoading(true);
        const created = await InvoiceApi.create(data);
        setInvoices((prev) => [...prev, created]);
      } finally {
        setLoading(false);
      }
    };

  const editInvoice = async (id: string, data: Partial<Invoice>) => {
    const updated: any = await InvoiceApi.update(id, data);
    setInvoices((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...updated } : i))
    );
  };

  const deleteInvoice = async (id: string) => {
    const result = await InvoiceApi.remove(id);
    if (result.success) {
      setInvoices((prev) => prev.filter((i) => i.id !== id));
    }
    return result;
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  return (
    <InvoiceContext.Provider
      value={{
        invoices,
        loading,
        fetchInvoices,
        deleteInvoice,
        editInvoice,
        createInvoice,
        getInvoiceById,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
};

export const useInvoices = () => {
  const context = useContext(InvoiceContext);
  if (!context)
    throw new Error("useInvoices must be used within an InvoiceProvider");
  return context;
};
