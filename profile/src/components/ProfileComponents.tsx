import {
  User,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  Settings,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
} from 'lucide-react';

export function ProfileCard({
  title,
  subtitle,
  icon: Icon,
  onClick,
}: {
  title: string;
  subtitle?: string;
  icon: any;
  onClick?: () => void;
}) {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

export function UserInfoCard({ user }: { user: any }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-6">
        <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
          <User className="w-10 h-10 text-primary-600" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">
            {user?.name || 'Nguyễn Văn A'}
          </h2>
          <p className="text-gray-600">
            {user?.email || 'nguyenvana@email.com'}
          </p>
          <p className="text-sm text-gray-500">
            {user?.phone || '+84 123 456 789'}
          </p>
        </div>
        <button className="px-4 py-2 text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 transition-colors">
          Chỉnh sửa
        </button>
      </div>
    </div>
  );
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  color = 'primary',
}: {
  title: string;
  value: string | number;
  icon: any;
  color?: 'primary' | 'green' | 'blue' | 'yellow';
}) {
  const colorClasses = {
    primary: 'bg-primary-100 text-primary-600',
    green: 'bg-green-100 text-green-600',
    blue: 'bg-blue-100 text-blue-600',
    yellow: 'bg-yellow-100 text-yellow-600',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center ${colorClasses[color]}`}
        >
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

export function PaymentMethodCard({
  type,
  last4,
  expiry,
  isDefault,
}: {
  type: string;
  last4: string;
  expiry: string;
  isDefault?: boolean;
}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{type}</h3>
            <p className="text-sm text-gray-600">**** **** **** {last4}</p>
            <p className="text-sm text-gray-500">Hết hạn: {expiry}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {isDefault && (
            <span className="px-2 py-1 bg-primary-100 text-primary-600 text-xs rounded-full">
              Mặc định
            </span>
          )}
          <button className="text-gray-400 hover:text-gray-600">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
