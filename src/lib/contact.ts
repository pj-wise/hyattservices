export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "phone" | "email" | "message", string>>;
  values?: {
    name: string;
    phone: string;
    email: string;
    address: string;
    frequency: string;
    message: string;
    services: string[];
  };
};

export const initialContactState: ContactState = { status: "idle" };
