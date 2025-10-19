import { useState } from 'react';
import { MapPin, Clock, Car, Star, Search, Filter } from 'lucide-react';
import {
  BookingCard,
  BookingForm,
  DriverCard,
} from '../components/BookingComponents';

export function BookingPage() {
  const [activeTab, setActiveTab] = useState<'book' | 'drivers'>('book');

  const bookingOptions = [
    {
      title: 'GrabCar',
      price: '25,000đ',
      rating: 4.8,
      duration: '15 min',
      distance: '5.2 km',
    },
    {
      title: 'GrabBike',
      price: '15,000đ',
      rating: 4.6,
      duration: '12 min',
      distance: '5.2 km',
    },
    {
      title: 'GrabCar Plus',
      price: '35,000đ',
      rating: 4.9,
      duration: '18 min',
      distance: '5.2 km',
    },
  ];

  const drivers = [
    {
      name: 'Nguyễn Văn A',
      rating: 4.8,
      car: 'Toyota Vios',
      plate: '30A-12345',
    },
    {
      name: 'Trần Thị B',
      rating: 4.9,
      car: 'Honda City',
      plate: '29B-67890',
    },
    {
      name: 'Lê Văn C',
      rating: 4.7,
      car: 'Hyundai Accent',
      plate: '51C-11111',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-primary-600">Đặt xe Grab</h1>
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab('book')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'book'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-600 hover:text-primary-600'
                }`}
              >
                Đặt xe
              </button>
              <button
                onClick={() => setActiveTab('drivers')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'drivers'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-600 hover:text-primary-600'
                }`}
              >
                Tài xế gần đây
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'book' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-1">
              <BookingForm />
            </div>

            {/* Available Options */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Các lựa chọn có sẵn
                </h2>
                <button className="flex items-center text-gray-600 hover:text-primary-600">
                  <Filter className="w-4 h-4 mr-2" />
                  Lọc
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {bookingOptions.map((option, index) => (
                  <BookingCard
                    key={index}
                    title={option.title}
                    price={option.price}
                    rating={option.rating}
                    duration={option.duration}
                    distance={option.distance}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-6">Tài xế gần đây</h2>
              <div className="space-y-4">
                {drivers.map((driver, index) => (
                  <DriverCard
                    key={index}
                    name={driver.name}
                    rating={driver.rating}
                    car={driver.car}
                    plate={driver.plate}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
