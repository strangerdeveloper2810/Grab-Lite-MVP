import { useState } from 'react';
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
  Star,
  Clock,
  Car,
} from 'lucide-react';
import {
  ProfileCard,
  UserInfoCard,
  StatsCard,
  PaymentMethodCard,
} from '../components/ProfileComponents';
import { useAuthStore } from '../stores';

export function ProfilePage() {
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'trips' | 'payment' | 'settings'
  >('overview');

  const stats = [
    {
      title: 'Tổng chuyến đi',
      value: '127',
      icon: Car,
      color: 'primary' as const,
    },
    {
      title: 'Đánh giá trung bình',
      value: '4.8',
      icon: Star,
      color: 'yellow' as const,
    },
    {
      title: 'Thời gian tiết kiệm',
      value: '45h',
      icon: Clock,
      color: 'green' as const,
    },
    {
      title: 'Điểm GrabRewards',
      value: '2,450',
      icon: Star,
      color: 'blue' as const,
    },
  ];

  const paymentMethods = [
    { type: 'Visa', last4: '1234', expiry: '12/25', isDefault: true },
    { type: 'Mastercard', last4: '5678', expiry: '08/26', isDefault: false },
  ];

  const recentTrips = [
    {
      from: 'Quận 1',
      to: 'Quận 7',
      date: 'Hôm nay',
      price: '25,000đ',
      rating: 5,
    },
    {
      from: 'Quận 3',
      to: 'Quận 10',
      date: 'Hôm qua',
      price: '18,000đ',
      rating: 4,
    },
    {
      from: 'Quận 2',
      to: 'Quận 9',
      date: '2 ngày trước',
      price: '32,000đ',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-primary-600">
              Hồ sơ cá nhân
            </h1>
            <div className="flex space-x-4">
              {(['overview', 'trips', 'payment', 'settings'] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                      activeTab === tab
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-600 hover:text-primary-600'
                    }`}
                  >
                    {tab === 'overview'
                      ? 'Tổng quan'
                      : tab === 'trips'
                      ? 'Chuyến đi'
                      : tab === 'payment'
                      ? 'Thanh toán'
                      : 'Cài đặt'}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* User Info */}
            <UserInfoCard user={user} />

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <StatsCard
                  key={index}
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                  color={stat.color}
                />
              ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProfileCard
                title="Chỉnh sửa hồ sơ"
                subtitle="Cập nhật thông tin cá nhân"
                icon={User}
              />
              <ProfileCard
                title="Phương thức thanh toán"
                subtitle="Quản lý thẻ và ví"
                icon={CreditCard}
              />
              <ProfileCard
                title="Lịch sử chuyến đi"
                subtitle="Xem các chuyến đi đã thực hiện"
                icon={Car}
              />
            </div>
          </div>
        )}

        {activeTab === 'trips' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-6">Chuyến đi gần đây</h2>
              <div className="space-y-4">
                {recentTrips.map((trip, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <Car className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {trip.from} → {trip.to}
                        </p>
                        <p className="text-sm text-gray-600">{trip.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary-600">
                        {trip.price}
                      </p>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="ml-1 text-sm text-gray-600">
                          {trip.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payment' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-6">
                Phương thức thanh toán
              </h2>
              <div className="space-y-4">
                {paymentMethods.map((method, index) => (
                  <PaymentMethodCard
                    key={index}
                    type={method.type}
                    last4={method.last4}
                    expiry={method.expiry}
                    isDefault={method.isDefault}
                  />
                ))}
              </div>
              <button className="mt-6 w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors">
                + Thêm phương thức thanh toán
              </button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProfileCard
                title="Thông báo"
                subtitle="Quản lý thông báo"
                icon={Bell}
              />
              <ProfileCard
                title="Bảo mật"
                subtitle="Cài đặt bảo mật tài khoản"
                icon={Shield}
              />
              <ProfileCard
                title="Trợ giúp"
                subtitle="Liên hệ hỗ trợ"
                icon={HelpCircle}
              />
              <ProfileCard
                title="Cài đặt chung"
                subtitle="Tùy chỉnh ứng dụng"
                icon={Settings}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <button
                onClick={logout}
                className="w-full flex items-center justify-center space-x-2 py-3 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Đăng xuất</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
