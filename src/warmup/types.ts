export type Address = {
  addressNumber?: number;
};

export interface CompleteAddress extends Address {
  street: string;
}

export type MoreCompleteAddress = CompleteAddress & { city: string };
