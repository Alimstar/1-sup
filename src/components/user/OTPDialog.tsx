
import React from 'react';
import { KeyRound } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

interface OTPDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  otpValue: string;
  onOtpChange: (value: string) => void;
  onVerify: () => void;
  actionType: 'delete' | 'promote';
}

const OTPDialog = ({ 
  open, 
  onOpenChange, 
  otpValue, 
  onOtpChange, 
  onVerify, 
  actionType 
}: OTPDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Vérification de sécurité</DialogTitle>
          <DialogDescription>
            {actionType === 'delete' 
              ? 'Veuillez entrer le code à 6 chiffres pour confirmer la suppression' 
              : 'Veuillez entrer le code à 6 chiffres pour confirmer le changement de rôle'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex items-center justify-center py-4">
          <div className="flex flex-col items-center gap-2">
            <KeyRound className="h-10 w-10 text-blue-500 mb-2" />
            <InputOTP maxLength={6} value={otpValue} onChange={onOtpChange}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={onVerify}>Vérifier</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default OTPDialog;
