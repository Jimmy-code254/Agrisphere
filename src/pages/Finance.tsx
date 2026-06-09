import { useState } from "react";
import { Card, CardContent } from "@/src/components/ui/Card";
import { Coins, Send, History, WalletCards } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { MpesaPayment } from "@/src/components/MpesaPayment";

interface Transaction {
  code: string;
  date: string;
  from: string;
  amount: string;
  status: string;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  { code: "QWE87Y21RT", date: "Today, 14:32", from: "Syngenta Agri (Payment)", amount: "-45,000", status: "Success" },
  { code: "QWE87Y21RS", date: "Today, 10:15", from: "Highland Co-op (Payout)", amount: "+120,500", status: "Success" },
  { code: "QWE87Y21RQ", date: "Yesterday, 16:40", from: "FarmMachinery Direct", amount: "-320,000", status: "Success" },
];

export default function Finance() {
  const [showSTKModal, setShowSTKModal] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

  const handlePaymentSuccess = (amount: string, phone: string, receiptNo: string) => {
    const newTx: Transaction = {
      code: receiptNo,
      date: "Just Now",
      from: `Customer (${phone})`,
      amount: `+${parseInt(amount).toLocaleString()}`,
      status: "Success"
    };
    
    setTransactions(prev => [newTx, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Financial Management & M-Pesa</h1>
          <p className="text-slate-500 mt-1">Track income, expenses, and process mobile payments instantly.</p>
        </div>
        <Button 
          className="bg-[#48b04a] hover:bg-[#3d933e] text-white border-none"
          onClick={() => setShowSTKModal(true)}
        >
          <Send className="h-4 w-4 mr-2" />
          M-Pesa Request (STK)
        </Button>
      </div>
      
      {/* Rest of the UI remains the same, need to add Dark Mode classes */}
      <div className="grid md:grid-cols-3 gap-6">
         <Card className="bg-slate-900 border-slate-800">
           <CardContent className="p-6 text-white">
             <div className="flex justify-between items-center mb-6">
                <span className="text-slate-400 font-medium text-sm">M-Pesa Business Till</span>
                <WalletCards className="h-5 w-5 text-[#48b04a]" />
             </div>
             <p className="text-4xl font-bold mb-1">KSh 1,240,500</p>
             <p className="text-slate-400 text-sm">Till Number: 847291</p>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="p-6">
             <div className="flex justify-between items-center mb-6">
                <span className="text-slate-500 font-medium text-sm">Pending Invoices</span>
                <Coins className="h-5 w-5 text-orange-500" />
             </div>
             <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">KSh 340,000</p>
             <p className="text-slate-500 text-sm">From 4 Buyers</p>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="p-6 flex flex-col justify-center items-center h-full gap-4 text-center">
             <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <History className="h-6 w-6 text-slate-500 dark:text-slate-400" />
             </div>
             <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">Generate Report</h3>
                <p className="text-sm text-slate-500">Export transaction history for tax and audit purposes.</p>
             </div>
             <Button variant="outline" size="sm" className="mt-2 text-xs">Export CSV</Button>
           </CardContent>
         </Card>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-medium">Transaction Code</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Entity</th>
                  <th className="px-6 py-4 font-medium text-right">Amount (KSh)</th>
                  <th className="px-6 py-4 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {transactions.map((tx) => (
                  <tr key={tx.code} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">{tx.code}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{tx.date}</td>
                    <td className="px-6 py-4 text-slate-900 dark:text-slate-100 font-medium">{tx.from}</td>
                    <td className={`px-6 py-4 font-bold text-right ${tx.amount.startsWith('+') ? 'text-[#48b04a]' : 'text-slate-900 dark:text-slate-100'}`}>{tx.amount}</td>
                    <td className="px-6 py-4 text-center">
                       <span className="px-2 py-1 bg-[#48b04a]/10 text-[#48b04a] text-xs font-bold rounded">Completed</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </CardContent>
      </Card>

      {/* Daraja STK Push Modal component */}
      {showSTKModal && (
        <MpesaPayment
          onClose={() => setShowSTKModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  )
}
