import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Clock, Mail } from 'lucide-react';

interface StatusBadgeProps {
  status: 'pending' | 'received' | 'verified';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    verified: {
      label: 'Verified',
      icon: CheckCircle2,
      className: 'bg-green-600 text-white hover:bg-green-700',
    },
    received: {
      label: 'Received',
      icon: Mail,
      className: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    pending: {
      label: 'Pending',
      icon: Clock,
      className: 'bg-amber-500 text-white hover:bg-amber-600',
    },
  };

  const { label, icon: Icon, className } = config[status];

  return (
    <Badge className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}