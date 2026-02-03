
import React, { useState, useEffect } from 'react';
import { 
  Eye, EyeOff, ChevronLeft, ChevronRight, CreditCard, QrCode, ArrowUpCircle, Settings, User, 
  Home, ArrowDownCircle, ShoppingBag, Heart, Smartphone, HelpCircle, 
  BadgePercent, Coins, ShieldCheck, CircleDollarSign, Loader2, 
  Plus, SmartphoneIcon, HandCoins, Umbrella, Store, Bitcoin, Barcode, 
  HandHeart, Search, ArrowUpRight, Copy, CheckCircle2, X, FileText,
  TrendingUp, Target, Sparkles, Laptop, Shirt, Car, Gamepad2, Dog, Wallet,
  CalendarClock, ShieldAlert, MonitorSmartphone, ArrowDownLeft, ArrowUpRight as ArrowUpRightIcon,
  SlidersHorizontal, Edit2, Shield, UserPlus
} from 'lucide-react';
import { UserData, Transaction, ViewState } from './types';
import PixFlow from './components/PixFlow';
import Receipt from './components/Receipt';
import EditProfile from './components/EditProfile';
import PixArea from './components/PixArea';
import AdminPanel from './components/AdminPanel';
import CreditCardDetail from './components/CreditCardDetail';
import AdjustLimit from './components/AdjustLimit';
import LoansDetail from './components/LoansDetail';
import LoanSimulation from './components/LoanSimulation';
import InvestmentsDetail from './components/InvestmentsDetail';
import InvestmentsCaixinhas from './components/InvestmentsCaixinhas';
import InsuranceDetail from './components/InsuranceDetail';
import ShoppingDetail from './components/ShoppingDetail';
import HelpDetail from './components/HelpDetail';
import AccountHistory from './components/AccountHistory';
import MyDataDetail from './components/MyDataDetail';
import ConfigureAccountDetail from './components/ConfigureAccountDetail';
import ConfigureCardsDetail from './components/ConfigureCardsDetail';
import ConfigureAppDetail from './components/ConfigureAppDetail';
import AboutNuDetail from './components/AboutNuDetail';

const DEFAULT_TRANSACTIONS: Transaction[] = [
  { id: 'tx_01', amount: 120.50, receiver: 'Supermercado Silva', pixKey: '12.345.678/0001-90', date: 'Hoje', time: '09:42', type: 'PIX_OUT', institution: 'Nu Pagamentos S.A.' },
  { id: 'tx_02', amount: 50.00, receiver: 'Mariana Oliveira', pixKey: 'mari@email.com', date: 'Hoje', time: '08:15', type: 'PIX_IN', institution: 'Nu Pagamentos S.A.' },
  { id: 'tx_03', amount: 24.90, receiver: 'Netflix Entretenimento', pixKey: 'pagamento@netflix.com', date: 'Ontem', time: '22:00', type: 'CREDIT_CARD', institution: 'Nu Pagamentos S.A.' },
  { id: 'tx_04', amount: 2500.00, receiver: 'Salário Mensal', pixKey: 'Empresa Demo LTDA', date: 'Ontem', time: '06:00', type: 'PIX_IN', institution: 'Banco do Brasil' },
  { id: 'tx_05', amount: 15.00, receiver: 'Padaria Central', pixKey: 'pix@padaria.com', date: '22 MAI', time: '17:30', type: 'PIX_OUT', institution: 'Nu Pagamentos S.A.' },
];

const DEFAULT_USER: UserData = {
  id: 'demo_user_01',
  name: 'Usuário Demo',
  balance: 5432.10,
  creditLimit: 5000,
  availableLimit: 4850.00,
  currentInvoice: 150.00,
  loanLimit: 15000,
  boxesBalance: 1200.00,
  showBalance: true,
  cpf: '123.456.789-00',
  birthDate: '01/01/1990',
  email: 'cliente@nubank.com.br',
  phone: '(11) 99999-9999',
  address: 'Av. Paulista, 1000 - São Paulo, SP',
  profession: 'Desenvolvedor(a)',
  monthlyIncome: 'R$ 8.500,00',
  agency: '0001',
  accountNumber: '1234567-8',
  isActive: true,
  planType: 'GOLD',
  transactions: DEFAULT_TRANSACTIONS
};

const App: React.FC = () => {
  const [user, setUser] = useState<UserData>(() => {
    try {
      const saved = localStorage.getItem('nu_demo_session');
      if (!saved) return DEFAULT_USER;
      const parsed = JSON.parse(saved);
      return (parsed && parsed.id) ? { ...DEFAULT_USER, ...parsed } : DEFAULT_USER;
    } catch (e) { 
      return DEFAULT_USER; 
    }
  });

  const [view, setView] = useState<ViewState>('HOME');
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('nu_demo_session', JSON.stringify(user));
    }
  }, [user]);

  const formatCurrency = (value: number) => {
    return (value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleTransferComplete = (transaction: Transaction) => {
    if (!user) return;
    
    const now = new Date();
    const enrichedTx: Transaction = {
      ...transaction,
      time: now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      date: 'Hoje'
    };

    setLastTransaction(enrichedTx);
    const newBalance = (user.balance || 0) - transaction.amount;
    const newTransactions = [enrichedTx, ...(user.transactions || [])];

    setView('LOADING');
    setTimeout(() => {
      setUser({ 
        ...user, 
        balance: newBalance, 
        transactions: newTransactions 
      });
      setView('RECEIPT');
    }, 1500);
  };

  const handleLogout = () => {
    localStorage.removeItem('nu_demo_session');
    setUser(DEFAULT_USER);
    setView('HOME');
  };

  const Header = ({ title, showBack = true, extra = null }: { title: string, showBack?: boolean, extra?: any }) => (
    <div className="bg-white px-4 py-4 flex justify-between items-center border-b border-gray-50 sticky top-0 z-50 h-16">
      <div className="flex items-center gap-2">
        {showBack && <button onClick={() => setView('HOME')} className="p-2 -ml-2"><ChevronLeft size={24} className="text-gray-400" /></button>}
        <span className="font-bold text-gray-900 text-[16px]">{title}</span>
      </div>
      {extra}
    </div>
  );

  return (
    <div className="flex justify-center bg-[#f0f1f5] min-h-screen">
      <div className="w-full max-w-md bg-white min-h-screen relative flex flex-col overflow-hidden shadow-2xl">
        
        {view === 'HOME' && (
          <div className="flex flex-col h-full bg-white overflow-y-auto hide-scrollbar pb-24 text-left">
            {/* Real Nu Purple Header */}
            <div className="bg-[#820AD1] px-6 pt-12 pb-14 relative overflow-hidden">
              <div className="flex justify-between items-center mb-8 relative z-10">
                <div 
                  className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center cursor-pointer active:scale-95 transition-transform overflow-hidden" 
                  onClick={() => setView('PROFILE')}
                >
                  {user.profilePicture ? (
                    <img src={user.profilePicture} alt="Perfil" className="w-full h-full object-cover" />
                  ) : (
                    <User className="text-white" size={24} />
                  )}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setUser({...user, showBalance: !user.showBalance})}>
                    {user.showBalance ? <Eye className="text-white" size={24} /> : <EyeOff className="text-white" size={24} />}
                  </button>
                  <button onClick={() => setView('HELP')}>
                    <HelpCircle className="text-white" size={24} />
                  </button>
                  <UserPlus className="text-white" size={24} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <h1 className="text-white text-[17px] font-bold">Olá, {user.name}</h1>
              </div>
            </div>

            {/* Main Content Sections */}
            <div className="flex-1 -mt-6 bg-white rounded-t-[28px] relative z-20">
              
              {/* Account Summary Section */}
              <div className="p-6 cursor-pointer active:bg-gray-50 transition-colors" onClick={() => setView('FINANCIALS')}>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-bold text-gray-900">Conta</span>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
                <div className="text-[20px] font-bold text-gray-900">
                  {user.showBalance ? formatCurrency(user.balance) : '••••'}
                </div>
              </div>

              {/* Functional Icons Row - Realistic Icons & Layout */}
              <div className="flex gap-4 px-6 py-4 overflow-x-auto hide-scrollbar">
                {[
                  { id: 'pix', icon: QrCode, label: 'Área Pix', action: () => setView('PIX_AREA') },
                  { id: 'pay', icon: Barcode, label: 'Pagar', action: () => setView('PAYMENTS') },
                  { id: 'transfer', icon: ArrowUpCircle, label: 'Transferir', action: () => setView('PIX_SEND') },
                  { id: 'deposit', icon: ArrowDownCircle, label: 'Depositar', action: () => {} },
                  { id: 'recharge', icon: Smartphone, label: 'Recarga de celular', action: () => setView('RECHARGE') },
                  { id: 'cobrar', icon: HandCoins, label: 'Cobrar', action: () => setView('CHARGING') },
                  { id: 'doar', icon: HandHeart, label: 'Doação', action: () => setView('DONATIONS') },
                  { id: 'invest', icon: TrendingUp, label: 'Investir', action: () => setView('INVESTMENTS') },
                ].map((item) => (
                  <div key={item.id} className="flex flex-col items-center gap-3 min-w-[80px]">
                    <div className="w-[72px] h-[72px] rounded-full bg-gray-100 flex items-center justify-center cursor-pointer active:bg-gray-200 transition-colors" onClick={item.action}>
                      <item.icon size={24} className="text-gray-900" />
                    </div>
                    <span className="text-[13px] font-bold text-gray-900 text-center leading-tight">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Meus Cartões Button */}
              <div className="px-6 my-6">
                <div className="bg-gray-100/70 p-5 rounded-[16px] flex items-center gap-4 cursor-pointer active:bg-gray-200 transition-colors" onClick={() => setView('CARDS')}>
                  <CreditCard size={22} className="text-gray-900" />
                  <span className="text-[14px] font-bold text-gray-900">Meus cartões</span>
                </div>
              </div>

              {/* Horizontal Banners Carousel */}
              <div className="flex gap-4 px-6 py-4 overflow-x-auto hide-scrollbar mb-4">
                {[
                  { text: 'Conheça o ', highlight: 'Modo Rua', detail: 'Sua conta mais protegida.', color: '#820AD1' },
                  { text: 'Seu ', highlight: 'informe de rendimentos', detail: 'já está disponível.', color: '#820AD1' },
                  { text: 'Novidade: ', highlight: 'Nu Shopping', detail: 'Descontos exclusivos em centenas de lojas.', color: '#820AD1' },
                ].map((item, idx) => (
                  <div key={idx} className="min-w-[280px] bg-gray-100/70 p-6 rounded-[24px] text-[14px] leading-relaxed cursor-pointer active:bg-gray-200 shadow-sm border border-gray-100/20 text-left">
                    <span className="text-gray-600 font-medium">{item.text}</span>
                    <span className="text-[#820AD1] font-bold">{item.highlight}</span>
                    <span className="text-gray-600 font-medium"> {item.detail}</span>
                  </div>
                ))}
              </div>

              <div className="h-[1px] bg-gray-100 mx-6 my-2"></div>

              {/* Credit Card Section Clickable */}
              <div className="px-6 py-6 cursor-pointer group" onClick={() => setView('CREDIT_CARD_DETAIL')}>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-900">Cartão de Crédito</span>
                  <ChevronRight size={20} className="text-gray-400 group-active:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-gray-500 font-medium mb-1">Fatura atual</p>
                <div className="text-[20px] font-bold text-gray-900">
                   {user.showBalance ? formatCurrency(user.currentInvoice || 0) : '••••'}
                </div>
                <p className="text-sm text-gray-400 mt-2 font-medium">Limite disponível <span className="font-bold">{formatCurrency(user.availableLimit || 2500)}</span></p>
              </div>

              <div className="h-[1px] bg-gray-100 mx-6 my-2"></div>

              {/* Loans Section Clickable */}
              <div className="px-6 py-6 cursor-pointer group" onClick={() => setView('LOANS')}>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-900">Empréstimo</span>
                  <ChevronRight size={20} className="text-gray-400 group-active:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-gray-500 font-medium">Valor disponível de até</p>
                <p className="text-[16px] font-bold text-gray-900 mt-1">{formatCurrency(user.loanLimit || 15000)}</p>
              </div>

              <div className="h-[1px] bg-gray-100 mx-6 my-2"></div>

              {/* Investments Section Clickable */}
              <div className="px-6 py-6 cursor-pointer group" onClick={() => setView('INVESTMENTS')}>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-900">Investimentos</span>
                  <ChevronRight size={20} className="text-gray-400 group-active:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-gray-500 font-medium">O jeito Nu de investir: sem asteriscos, simples e gratuito.</p>
                <div className="mt-4 flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                  <Coins className="text-[#820AD1]" size={20} />
                  <span className="text-sm font-bold text-gray-900">Meu dinheiro guardado</span>
                  <span className="ml-auto text-sm font-bold text-gray-900">{user.showBalance ? formatCurrency(user.boxesBalance) : '••••'}</span>
                </div>
              </div>

              <div className="h-[1px] bg-gray-100 mx-6 my-2"></div>

              {/* Insurance Section Clickable */}
              <div className="px-6 py-6 cursor-pointer group" onClick={() => setView('INSURANCE')}>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-900">Seguros</span>
                  <ChevronRight size={20} className="text-gray-400 group-active:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-gray-500 font-medium">Proteção para você, seu celular e seus bens.</p>
                <div className="mt-6 flex flex-col gap-3">
                   <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-4">
                      <Umbrella className="text-[#820AD1]" size={20} />
                      <span className="text-sm font-bold text-gray-900">Seguro Vida</span>
                   </div>
                   <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-4">
                      <SmartphoneIcon className="text-[#820AD1]" size={20} />
                      <span className="text-sm font-bold text-gray-900">Seguro Celular</span>
                   </div>
                </div>
              </div>

              <div className="h-[1px] bg-gray-100 mx-6 my-2"></div>

              {/* Shopping Section Clickable */}
              <div className="px-6 py-6 cursor-pointer group" onClick={() => setView('SHOPPING_DETAIL')}>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-900">Shopping</span>
                  <ChevronRight size={20} className="text-gray-400 group-active:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-gray-500 font-medium mb-4 text-left">Vantagens exclusivas e cashback nas melhores marcas.</p>
                <div className="flex gap-4">
                  {['Magalu', 'Amazon', 'Netshoes', 'Casas Bahia'].map(store => (
                    <div key={store} className="flex flex-col items-center gap-2">
                       <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center">
                          <Store size={20} className="text-gray-500" />
                       </div>
                       <span className="text-[11px] font-bold text-gray-600">{store}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* INVESTMENTS VIEWS */}
        {view === 'INVESTMENTS' && (
          <InvestmentsDetail 
            user={user} 
            onBack={() => setView('HOME')} 
            onOpenCaixinhas={() => setView('INVESTMENTS_CAIXINHAS')}
          />
        )}
        
        {view === 'INVESTMENTS_CAIXINHAS' && (
          <InvestmentsCaixinhas 
            user={user} 
            onBack={() => setView('INVESTMENTS')} 
          />
        )}

        {/* INSURANCE VIEW */}
        {view === 'INSURANCE' && (
          <InsuranceDetail 
            user={user} 
            onBack={() => setView('HOME')} 
          />
        )}

        {/* SHOPPING VIEW */}
        {view === 'SHOPPING_DETAIL' && (
          <ShoppingDetail 
            user={user} 
            onBack={() => setView('HOME')} 
          />
        )}

        {/* HELP VIEW */}
        {view === 'HELP' && (
          <HelpDetail 
            onBack={() => setView('HOME')} 
          />
        )}

        {/* MY DATA VIEW */}
        {view === 'MY_DATA' && (
          <MyDataDetail 
            user={user}
            onBack={() => setView('PROFILE')}
            onSave={(updatedUser) => {
              setUser(updatedUser);
            }}
          />
        )}

        {/* CONFIGURE ACCOUNT VIEW */}
        {view === 'CONFIGURE_ACCOUNT' && (
          <ConfigureAccountDetail 
            onBack={() => setView('PROFILE')} 
          />
        )}

        {/* CONFIGURE CARDS VIEW */}
        {view === 'CONFIGURE_CARDS' && (
          <ConfigureCardsDetail 
            onBack={() => setView('PROFILE')} 
            onAdjustLimit={() => setView('ADJUST_LIMIT')}
          />
        )}

        {/* CONFIGURE APP VIEW */}
        {view === 'CONFIGURE_APP' && (
          <ConfigureAppDetail 
            onBack={() => setView('PROFILE')} 
          />
        )}

        {/* ABOUT NU VIEW */}
        {view === 'ABOUT_NU' && (
          <AboutNuDetail 
            onBack={() => setView('PROFILE')} 
          />
        )}

        {/* CREDIT CARD VIEW */}
        {view === 'CREDIT_CARD_DETAIL' && (
          <CreditCardDetail 
            user={user} 
            onBack={() => setView('HOME')} 
            onAdjustLimit={() => setView('ADJUST_LIMIT')}
          />
        )}

        {/* ADJUST LIMIT VIEW */}
        {view === 'ADJUST_LIMIT' && (
          <AdjustLimit 
            currentLimit={user.creditLimit}
            availableLimit={user.availableLimit}
            onBack={() => {
                // Return to appropriate view
                if (view === 'ADJUST_LIMIT') setView('CREDIT_CARD_DETAIL');
            }}
            onSave={(newLimit) => {
              setUser({ ...user, availableLimit: newLimit });
              setView('CREDIT_CARD_DETAIL');
            }}
          />
        )}

        {/* LOANS VIEW */}
        {view === 'LOANS' && (
          <LoansDetail 
            user={user} 
            onBack={() => setView('HOME')} 
            onNewLoan={() => setView('LOAN_SIMULATION')}
          />
        )}

        {/* LOAN SIMULATION VIEW */}
        {view === 'LOAN_SIMULATION' && (
          <LoanSimulation 
            loanLimit={user.loanLimit}
            onBack={() => setView('LOANS')}
            onFinish={(amount) => {
              // Simulate taking the loan
              setView('LOADING');
              setTimeout(() => {
                setUser({
                  ...user,
                  balance: user.balance + amount,
                  loanLimit: user.loanLimit - amount
                });
                setView('HOME');
              }, 1500);
            }}
          />
        )}

        {/* FINANCIALS / HISTORY VIEW */}
        {view === 'FINANCIALS' && (
          <AccountHistory 
            balance={user.balance}
            showBalance={user.showBalance}
            transactions={user.transactions || []}
            onBack={() => setView('HOME')}
            onSelectTransaction={(tx) => {
              setLastTransaction(tx);
              setView('RECEIPT');
            }}
          />
        )}

        {/* Other Realistic Views */}
        {view === 'PAYMENTS' && (
          <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
             <Header title="Pagar" />
             <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-left">O que você quer pagar?</h2>
                <div className="space-y-4">
                   {[
                     { label: 'Pagar com Pix', icon: QrCode, description: 'Leia um QR Code ou cole o código Pix.' },
                     { label: 'Pagar boleto', icon: Barcode, description: 'Use a câmera para ler o boleto ou cole o código.' },
                     { label: 'Pagar fatura do cartão', icon: CreditCard, description: 'Libere o limite do seu cartão agora.' },
                   ].map(item => (
                     <div key={item.label} className="p-6 bg-gray-50 rounded-[24px] flex items-center gap-5 cursor-pointer active:bg-gray-100 transition-colors text-left">
                        <item.icon size={26} className="text-[#820AD1]" />
                        <div>
                           <p className="font-bold text-gray-900">{item.label}</p>
                           <p className="text-xs text-gray-500 font-medium">{item.description}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {view === 'CARDS' && (
           <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
              <Header title="Meus cartões" />
              <div className="p-8">
                <div className="mb-12">
                   <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6 text-left">CARTÃO VIRTUAL</p>
                   <div className="bg-[#820AD1] p-8 rounded-[24px] text-white flex flex-col justify-between h-[180px] shadow-xl shadow-purple-900/20 relative overflow-hidden text-left">
                      <div className="flex justify-between items-start">
                         <div className="w-12 h-10 bg-white/20 rounded-lg"></div>
                         <div className="w-10 h-10 border-2 border-white/20 rounded-full"></div>
                      </div>
                      <div>
                         <p className="text-[14px] font-bold mb-1 opacity-80">Cartão Virtual</p>
                         <p className="text-[18px] font-bold tracking-widest">•••• •••• •••• 1234</p>
                      </div>
                      <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full"></div>
                   </div>
                </div>
                
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6 text-left">CARTÃO FÍSICO</p>
                <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-[24px] border border-gray-100 text-left">
                   <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                      <CreditCard className="text-gray-400" />
                   </div>
                   <div>
                      <p className="font-bold text-gray-900">Nu Platinum</p>
                      <p className="text-xs text-gray-500 font-medium">Ativo • Final 5678</p>
                   </div>
                   <ChevronRight size={18} className="text-gray-300 ml-auto" />
                </div>

                <button className="mt-12 w-full flex items-center justify-center gap-3 border-2 border-[#820AD1] text-[#820AD1] py-4 rounded-full font-bold active:bg-purple-50">
                   <Plus size={20} />
                   Criar cartão virtual
                </button>
              </div>
           </div>
        )}

        {view === 'PIX_AREA' && <PixArea onBack={() => setView('HOME')} onSelectAction={(a) => a === 'transfer' ? setView('PIX_SEND') : null} />}
        {view === 'PIX_SEND' && <PixFlow onBack={() => setView('PIX_AREA')} onComplete={handleTransferComplete} balance={user.balance} />}
        {view === 'PROFILE' && <EditProfile user={user} onSave={(u) => { setUser(u); setView('HOME'); }} onBack={() => setView('HOME')} onLogout={handleLogout} onOpenAdmin={() => setView('ADMIN')} onOpenHelp={() => setView('HELP')} onOpenMyData={() => setView('MY_DATA')} onOpenConfigureAccount={() => setView('CONFIGURE_ACCOUNT')} onOpenConfigureCards={() => setView('CONFIGURE_CARDS')} onOpenConfigureApp={() => setView('CONFIGURE_APP')} onOpenAboutNu={() => setView('ABOUT_NU')} />}
        {view === 'RECEIPT' && lastTransaction && <Receipt transaction={lastTransaction} onClose={() => setView('HOME')} userName={user.name} />}
        {view === 'ADMIN' && <AdminPanel onBack={() => setView('HOME')} />}
        
        {view === 'LOADING' && (
          <div className="flex flex-col items-center justify-center h-full p-8 bg-white fixed inset-0 z-[150]">
            <Loader2 className="text-[#820AD1] animate-spin mb-6" size={64} />
            <h2 className="text-2xl font-bold text-gray-900">Processando...</h2>
          </div>
        )}

        {/* Realistic Bottom Navigation Bar */}
        {(['HOME', 'FINANCIALS', 'CARDS', 'INVESTMENTS', 'SHOPPING_DETAIL', 'INVESTMENTS_CAIXINHAS', 'INSURANCE', 'HELP', 'MY_DATA', 'CONFIGURE_ACCOUNT', 'CONFIGURE_CARDS', 'CONFIGURE_APP', 'ABOUT_NU'].includes(view)) && (
          <div className="h-[76px] border-t border-gray-100 flex justify-around items-center bg-white/95 backdrop-blur-md fixed bottom-0 w-full max-w-md z-50 px-6">
            <div 
              className={`flex flex-col items-center gap-1 cursor-pointer transition-all ${view === 'HOME' ? 'text-[#820AD1]' : 'text-gray-400'}`} 
              onClick={() => setView('HOME')}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${view === 'HOME' ? 'bg-[#820AD1]/10' : ''}`}>
                 <Home size={26} strokeWidth={view === 'HOME' ? 2.5 : 1.5} />
              </div>
            </div>
            <div 
              className={`flex flex-col items-center gap-1 cursor-pointer transition-all ${(['INVESTMENTS', 'INVESTMENTS_CAIXINHAS', 'FINANCIALS'].includes(view)) ? 'text-[#820AD1]' : 'text-gray-400'}`} 
              onClick={() => setView('FINANCIALS')}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${(['INVESTMENTS', 'INVESTMENTS_CAIXINHAS', 'FINANCIALS'].includes(view)) ? 'bg-[#820AD1]/10' : ''}`}>
                 <ArrowUpRightIcon size={26} strokeWidth={(['INVESTMENTS', 'INVESTMENTS_CAIXINHAS', 'FINANCIALS'].includes(view)) ? 2.5 : 1.5} />
              </div>
            </div>
            <div 
              className={`flex flex-col items-center gap-1 cursor-pointer transition-all ${view === 'SHOPPING_DETAIL' ? 'text-[#820AD1]' : 'text-gray-400'}`} 
              onClick={() => setView('SHOPPING_DETAIL')}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${view === 'SHOPPING_DETAIL' ? 'bg-[#820AD1]/10' : ''}`}>
                 <ShoppingBag size={26} strokeWidth={view === 'SHOPPING_DETAIL' ? 2.5 : 1.5} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
