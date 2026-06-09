import React, { useState } from "react";
import { Card, CardContent } from "@/src/components/ui/Card";
import { X, Smartphone, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

interface MpesaPaymentProps {
  onClose: () => void;
  onSuccess: (amount: string, phone: string, receiptNo: string) => void;
}

export function MpesaPayment({ onClose, onSuccess }: MpesaPaymentProps) {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState("");

  const validatePhone = (p: string) => {
    // Basic Kenyan phone format validation
    const cleanPhone = p.replace(/\D/g, '');
    if (cleanPhone.length === 9 && (cleanPhone.startsWith('7') || cleanPhone.startsWith('1'))) {
       return `254${cleanPhone}`;
    }
    if (cleanPhone.length === 10 && cleanPhone.startsWith('0')) {
       return `254${cleanPhone.substring(1)}`;
    }
    if (cleanPhone.length === 12 && cleanPhone.startsWith('254')) {
       return cleanPhone;
    }
    return null;
  }

  const generateReceiptNumber = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'Q'; // Typical Mpesa prefix
    for (let i = 0; i < 9; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  const handleSTKPush = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    
    if (Number(amount) <= 0) {
      setErrorMessage("Please enter a valid amount greater than 0.");
      setStatus('error');
      return;
    }

    // Since we prepended +254 in the UI implicitly, we might just have the 9 digits or a full string.
    // Ensure we handle what the user typed. We prepend +254 in the visual input but not in value if user doesn't type it? 
    // Wait, the UI has +254 as a span prefix. So user types '712345678'.
    const fullPhone = `254${phone}`;
    const formattedPhone = validatePhone(fullPhone);
    
    if (!formattedPhone) {
      setErrorMessage("Invalid Kenyan phone number format. Please ensure you enter 9 digits starting with 7 or 1.");
      setStatus('error');
      return;
    }

    setStatus('processing');
    
    // Simulate Daraja STK Push flow with Mock Transaction Status Handler
    setTimeout(() => {
      // 90% success rate simulation
      if (Math.random() > 0.1) {
        setStatus('success');
        const receiptNo = generateReceiptNumber();
        setTimeout(() => {
          onSuccess(amount, formattedPhone, receiptNo);
          onClose(); // Automatically close after a short delay
        }, 3000);
      } else {
         setStatus('error');
         setErrorMessage("Transaction timed out or was cancelled by the customer.");
      }
    }, 3500);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="bg-[#48b04a]/10 p-2 rounded-full">
                <Smartphone className="h-5 w-5 text-[#48b04a]" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">Send STK Push Request</h3>
            </div>
            <button 
              onClick={onClose} 
              disabled={status === 'processing'}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50"
            >
              <X className="h-5 w-5" />
            </button>
        </div>
        <CardContent className="p-6">
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
              <CheckCircle2 className="h-16 w-16 text-[#48b04a] animate-in zoom-in" />
              <div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">Payment Successful!</h4>
                <p className="text-slate-500 mt-2">The customer successfully authorized KSh {amount}. Updating records...</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSTKPush} className="space-y-4">
              {status === 'error' && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-md flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 dark:text-slate-200">Customer Phone Number</label>
                <div className="flex focus-within:ring-2 focus-within:ring-[#48b04a] rounded-md transition-all">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 text-sm">
                      +254
                    </span>
                    <input 
                      type="text" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="712 345 678"
                      disabled={status === 'processing'}
                      className="flex-1 h-10 px-3 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded-r-md bg-white dark:bg-slate-900 dark:text-white focus:outline-none disabled:opacity-50"
                    />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 dark:text-slate-200">Amount (KSh)</label>
                <input 
                  type="number" 
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 5000"
                  disabled={status === 'processing'}
                  className="w-full h-10 px-3 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded-md bg-white dark:bg-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#48b04a] disabled:opacity-50"
                />
              </div>
              <div className="pt-4">
                <Button 
                  type="submit" 
                  className="w-full bg-[#48b04a] hover:bg-[#3d933e] text-white"
                  disabled={status === 'processing'}
                >
                  {status === 'processing' ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Waiting for Customer Pin...
                    </>
                  ) : 'Initiate Daraja STK Push'}
                </Button>
              </div>
              {status === 'processing' && (
                <p className="text-xs text-center text-slate-500 mt-2 animate-pulse">
                  Prompt has been sent to the user's phone. Please wait for them to enter their M-PESA PIN.
                </p>
              )}
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
