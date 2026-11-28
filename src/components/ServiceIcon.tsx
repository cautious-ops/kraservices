import {
  Award,
  Banknote,
  Building2,
  FileCheck2,
  FileText,
  IdCard,
  MailCheck,
  Receipt,
  Scale,
  Store,
  UserCheck,
} from 'lucide-react';

interface ServiceIconProps {
  icon: string;
  className?: string;
}

export function ServiceIcon({ icon, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (icon) {
    case 'id-card':
      return <IdCard className={className} aria-hidden="true" />;
    case 'file-check':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'mail-check':
      return <MailCheck className={className} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={className} aria-hidden="true" />;
    case 'banknote':
      return <Banknote className={className} aria-hidden="true" />;
    case 'user-check':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'store':
      return <Store className={className} aria-hidden="true" />;
    case 'building-2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={className} aria-hidden="true" />;
    default:
      return <FileText className={className} aria-hidden="true" />;
  }
}
