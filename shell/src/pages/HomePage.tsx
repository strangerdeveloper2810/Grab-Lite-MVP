import { MapPin, Clock, Star } from "lucide-react";

// Components
import { Button } from "../components";

// Stores
import { useAuthStore } from "../stores";

export function HomePage() {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-green-600">Grab Lite</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Xin chào, {user?.name}
              </span>
              <Button variant="outline" size="sm" onClick={logout}>
                Đăng xuất
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tailwind CSS Test */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-green-600">
            🎉 Tailwind CSS Test
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-100 p-4 rounded-lg">
              <h3 className="font-medium text-blue-800">Blue Card</h3>
              <p className="text-blue-600 text-sm">This should be blue</p>
            </div>
            <div className="bg-red-100 p-4 rounded-lg">
              <h3 className="font-medium text-red-800">Red Card</h3>
              <p className="text-red-600 text-sm">This should be red</p>
            </div>
            <div className="bg-green-100 p-4 rounded-lg">
              <h3 className="font-medium text-green-800">Green Card</h3>
              <p className="text-green-600 text-sm">This should be green</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Đặt xe ngay</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <MapPin className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium">Điểm đón</p>
                    <p className="text-sm text-gray-500">Chọn vị trí đón</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <MapPin className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-medium">Điểm đến</p>
                    <p className="text-sm text-gray-500">Chọn điểm đến</p>
                  </div>
                </div>
                <Button size="lg" className="w-full">
                  Tìm tài xế
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Bookings */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Chuyến đi gần đây</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium">123 Main St</p>
                      <p className="text-xs text-gray-500">Hôm qua, 14:30</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-green-600">
                    45,000đ
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium">456 Oak Ave</p>
                      <p className="text-xs text-gray-500">
                        2 ngày trước, 09:15
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-green-600">
                    32,000đ
                  </span>
                </div>
              </div>
            </div>

            {/* Driver Rating */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Đánh giá tài xế</h3>
              <div className="flex items-center space-x-2 mb-2">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-gray-300" />
                <span className="text-sm text-gray-600">4.2</span>
              </div>
              <p className="text-sm text-gray-500">
                Tài xế thân thiện và chuyên nghiệp
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
