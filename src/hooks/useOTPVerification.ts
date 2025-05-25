
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useLocalizationContext } from '@/contexts/LocalizationContext';

type ActionType = 'delete' | 'promote';

interface UseOTPVerificationProps {
  onVerifySuccess: (type: ActionType, targetId: string) => void;
}

export const useOTPVerification = ({ onVerifySuccess }: UseOTPVerificationProps) => {
  const [otpValue, setOtpValue] = useState("");
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [currentOTP, setCurrentOTP] = useState<string>("");
  const [actionType, setActionType] = useState<ActionType>('delete');
  const [targetId, setTargetId] = useState<string | null>(null);
  const { toast } = useToast();
  const { t } = useLocalizationContext();
  
  const generateOTP = (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };
  
  const initiateOTPVerification = (type: ActionType, id: string) => {
    const generatedOTP = generateOTP();
    setCurrentOTP(generatedOTP);
    setActionType(type);
    setTargetId(id);
    setShowOtpDialog(true);
    setOtpValue("");
    
    console.log(`Votre code de vérification pour ${type}: ${generatedOTP}`);
    toast({
      title: t('verificationCodeGenerated'),
      description: t('verificationCodeDescription', { code: generatedOTP })
    });
  };
  
  const verifyOTP = () => {
    if (otpValue === currentOTP && targetId) {
      onVerifySuccess(actionType, targetId);
      setShowOtpDialog(false);
    } else {
      toast({
        title: t('incorrectCode'),
        description: t('incorrectCodeDescription'),
        variant: "destructive"
      });
    }
  };
  
  const closeOtpDialog = () => {
    setShowOtpDialog(false);
  };
  
  return {
    otpValue,
    setOtpValue,
    showOtpDialog,
    actionType,
    targetId,
    initiateOTPVerification,
    verifyOTP,
    closeOtpDialog
  };
};
