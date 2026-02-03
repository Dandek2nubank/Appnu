
export interface UserData {
  id?: string;
  name: string;
  profilePicture?: string;
  balance: number;
  creditLimit: number;
  availableLimit: number;
  currentInvoice: number;
  loanLimit: number;
  boxesBalance: number;
  showBalance: boolean;
  cpf: string;
  birthDate?: string;
  email?: string;
  phone?: string;
  address?: string;
  profession?: string;
  monthlyIncome?: string;
  agency?: string;
  accountNumber?: string;
  password?: string;
  isActive: boolean;
  planType: 'SILVER' | 'GOLD' | 'PLATINUM';
  createdAt?: string;
  expiresAt?: string;
  transactions?: Transaction[];
}

export interface Transaction {
  id: string;
  amount: number;
  receiver: string;
  pixKey: string;
  date: string;
  time?: string;
  type: 'PIX_OUT' | 'PIX_IN' | 'CREDIT_CARD' | 'TRANSFER';
  category?: string;
  institution?: string;
}

export type ViewState = 
  | 'LOGIN' 
  | 'HOME' 
  | 'PIX_AREA' 
  | 'PIX_SEND' 
  | 'RECEIPT' 
  | 'PROFILE' 
  | 'LOADING' 
  | 'CARDS' 
  | 'FINANCIALS' 
  | 'SHOPPING' 
  | 'SHOPPING_DETAIL'
  | 'INVESTMENTS'
  | 'INVESTMENTS_CAIXINHAS'
  | 'LOANS'
  | 'LOAN_SIMULATION'
  | 'INSURANCE'
  | 'CREDIT_CARD_DETAIL'
  | 'ADJUST_LIMIT'
  | 'PAYMENTS'
  | 'RECHARGE'
  | 'CHARGING'
  | 'DONATIONS'
  | 'BOLETO_PAY'
  | 'ADMIN'
  | 'HELP'
  | 'MY_DATA'
  | 'CONFIGURE_ACCOUNT'
  | 'CONFIGURE_CARDS'
  | 'CONFIGURE_APP'
  | 'ABOUT_NU';
