
import React from 'react';
import { KeyRound } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useLocalizationContext } from '@/contexts/LocalizationContext';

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
  const { t } = useLocalizationContext();
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('securityVerification')}</DialogTitle>
          <DialogDescription>
            {actionType === 'delete' 
              ? t('enterCodeForDeletion')
              : t('enterCodeForRoleChange')}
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
          <Button variant="outline" onClick={() => onOpenChange(false)}>{t('cancel')}</Button>
          <Button onClick={onVerify}>{t('verify')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default OTPDialog;
