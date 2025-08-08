import Header from "../components/Layout/Header";
import { ArrowRight, CheckCircle, Clock, Calendar } from "lucide-react";
import Footer from "../components/Layout/Footer";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}

      <Header />
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 border-4 border-gray-800 rounded-full flex items-center justify-center">
                <div className="w-16 h-16 border-2 border-gray-800 rounded-full relative">
                  <div className="absolute top-1/2 left-1/2 w-1 h-5 bg-gray-800 origin-bottom transform -translate-x-1/2 -translate-y-full rotate-45"></div>
                  <div className="absolute top-1/2 left-1/2 w-1 h-7 bg-gray-800 origin-bottom transform -translate-x-1/2 -translate-y-full rotate-90"></div>
                  <div className="absolute inset-2 border-dotted border-2 border-gray-600 rounded-full"></div>
                </div>
              </div>
            </div>
            <h2 className="text-5xl font-light text-gray-900 mb-6">
              Zamanınızı Etkili Kullanın
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              MyTodo ile görevlerinizi organize edin, zamanınızı yönetin ve
              produktiviteninizi artırın. Basit, şık ve güçlü.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/tasks"
                className="bg-gray-900 text-white px-8 py-3 rounded-lg text-lg hover:bg-gray-800 transition-colors flex items-center space-x-2"
              >
                <span>Ücretsiz Başlayın</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              Özellikler
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Günlük hayatınızı kolaylaştıran akıllı özellikler ile donatılmış
              modern bir todo uygulaması.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle className="w-6 h-6 text-gray-700" />
              </div>
              <h4 className="text-xl font-medium text-gray-900 mb-3">
                Akıllı Görev Yönetimi
              </h4>
              <p className="text-gray-600">
                Görevlerinizi kategorize edin, öncelik belirleyin ve akıllı
                hatırlatmalar alın.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-gray-700" />
              </div>
              <h4 className="text-xl font-medium text-gray-900 mb-3">
                Zaman Takibi
              </h4>
              <p className="text-gray-600">
                Görevlerinize harcadığınız zamanı takip edin ve verimlilik
                analizlerinizi görün.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6 text-gray-700" />
              </div>
              <h4 className="text-xl font-medium text-gray-900 mb-3">
                Takvim Entegrasyonu
              </h4>
              <p className="text-gray-600">
                Takvim uygulamanızla senkronize olun ve randevularınızı hiç
                kaçırmayın.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-light text-gray-900 mb-2">50K+</div>
              <div className="text-gray-600">Mutlu Kullanıcı</div>
            </div>
            <div>
              <div className="text-4xl font-light text-gray-900 mb-2">1M+</div>
              <div className="text-gray-600">Tamamlanan Görev</div>
            </div>
            <div>
              <div className="text-4xl font-light text-gray-900 mb-2">
                99.9%
              </div>
              <div className="text-gray-600">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              Fiyatlandırma
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              İhtiyaçlarınıza uygun plan seçin ve hemen başlayın.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="text-center">
                <h4 className="text-xl font-medium text-gray-900 mb-2">
                  Başlangıç
                </h4>
                <div className="text-3xl font-light text-gray-900 mb-4">
                  Ücretsiz
                </div>
                <ul className="text-gray-600 space-y-2 mb-8">
                  <li>• 50 görev</li>
                  <li>• Temel özellikler</li>
                  <li>• Mobil uygulama</li>
                </ul>
                <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  Başlayın
                </button>
              </div>
            </div>

            <div className="bg-gray-900 text-white p-8 rounded-xl shadow-sm relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-yellow-400 text-gray-900 text-sm font-medium px-3 py-1 rounded-full">
                  Popüler
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-xl font-medium mb-2">Pro</h4>
                <div className="text-3xl font-light mb-4">
                  ₺29<span className="text-lg text-gray-400">/ay</span>
                </div>
                <ul className="text-gray-300 space-y-2 mb-8">
                  <li>• Sınırsız görev</li>
                  <li>• Gelişmiş özellikler</li>
                  <li>• Zaman takibi</li>
                  <li>• Takvim entegrasyonu</li>
                </ul>
                <button className="w-full bg-white text-gray-900 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                  Pro'ya Geçin
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="text-center">
                <h4 className="text-xl font-medium text-gray-900 mb-2">
                  Takım
                </h4>
                <div className="text-3xl font-light text-gray-900 mb-4">
                  ₺99<span className="text-lg text-gray-600">/ay</span>
                </div>
                <ul className="text-gray-600 space-y-2 mb-8">
                  <li>• Takım özellikleri</li>
                  <li>• Yönetici paneli</li>
                  <li>• Raporlama</li>
                  <li>• Öncelikli destek</li>
                </ul>
                <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  İletişime Geçin
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
