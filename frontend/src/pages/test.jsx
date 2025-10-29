import React, { useState } from 'react';
import AssistantPanel from '../components/AssistantPanel';

export default function Home() {
  const [mood, setMood] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [theme, setTheme] = useState({
    bg: 'bg-white',
    text: 'text-gray-800',
    productImages: [
      { name: "Cozy Hoodie", img: "https://images.unsplash.com/photo-1618354691790-1a24b7a56e57?auto=format&fit=crop&w=800&q=80" },
  { name: "Minimalist Watch", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80" },
  { name: "Wireless Headphones", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80" },
  { name: "Vintage Camera", img: "https://images.unsplash.com/photo-1519183071298-a2962be96c85?auto=format&fit=crop&w=800&q=80" },
  { name: "Running Shoes", img: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=800&q=80" },
  { name: "Leather Backpack", img: "https://images.unsplash.com/photo-1600181954207-6be6e6d7a0e5?auto=format&fit=crop&w=800&q=80" },
  { name: "Scented Candle", img: "https://images.unsplash.com/photo-1600166898404-9be1de6f3f5e?auto=format&fit=crop&w=800&q=80" },
  { name: "Indoor Plant", img: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=800&q=80" },
  { name: "Smartphone", img: "https://images.unsplash.com/photo-1510557880182-3de1b81e8d52?auto=format&fit=crop&w=800&q=80" },
  { name: "Coffee Mug", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80" },
  { name: "Yoga Mat", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80" },
  { name: "Sunglasses", img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80" },
  { name: "Travel Suitcase", img: "https://images.unsplash.com/photo-1520975918311-2c1f6a0f3a24?auto=format&fit=crop&w=800&q=80" },
  { name: "Comfy Blanket", img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80" },
  { name: "Desk Lamp", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80" },
  { name: "Bluetooth Speaker", img: "https://images.unsplash.com/photo-1555617117-08fda9a77690?auto=format&fit=crop&w=800&q=80" },
  { name: "Casual T-Shirt", img: "https://images.unsplash.com/photo-1520975918311-2c1f6a0f3a24?auto=format&fit=crop&w=800&q=80" },
  { name: "Water Bottle", img: "https://images.unsplash.com/photo-1616628188590-5e2ef38d2f7f?auto=format&fit=crop&w=800&q=80" },
  { name: "Smartwatch", img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=800&q=80" },
  { name: "Perfume", img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80" },
   ],
    title: 'Adaptive Mood-Aware Shop (Demo)',
  });

  const updateTheme = (detectedMood) => {
    let themeConfig = {};
    switch (detectedMood) {
      case 'happy':
        themeConfig = {
          bg: 'bg-yellow-50',
          text: 'text-yellow-900',
          productImages: [
            { name: 'Sunny Summer Dress', img: 'https://images.unsplash.com/photo-1520975918311-2c1f6a0f3a24?auto=format&fit=crop&w=800&q=80' },
            { name: 'Vibrant Sneakers', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80' },
            { name: 'Color Pop Sunglasses', img: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80' },
            { name: 'Smiley Coffee Mug', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80' },
            { name: 'Tropical Tote Bag', img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80' },
            { name: 'Sunshine Candle Set', img: 'https://images.unsplash.com/photo-1616469829599-32f72ca3fd9b?auto=format&fit=crop&w=800&q=80' },
            { name: 'Citrus Splash Drink', img: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80' },
            { name: 'Rainbow Stationery', img: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80' },
            { name: 'Cheerful Notebook', img: 'https://images.unsplash.com/photo-1535909339369-9c3e1e10a2a3?auto=format&fit=crop&w=800&q=80' },
            { name: 'Joyful Cushion', img: 'https://images.unsplash.com/photo-1598300058501-3a9d8b3b72c8?auto=format&fit=crop&w=800&q=80' },
            { name: 'Happy Wall Art', img: 'https://images.unsplash.com/photo-1602526217939-fbc746f6c95a?auto=format&fit=crop&w=800&q=80' },
            { name: 'Colorful Headphones', img: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?auto=format&fit=crop&w=800&q=80' },
            { name: 'Vivid Beach Hat', img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80' },
            { name: 'Lively Plant Pot', img: 'https://images.unsplash.com/photo-1524593166156-312f2b11bb1a?auto=format&fit=crop&w=800&q=80' },
            { name: 'Choco Bliss Bar', img: 'https://images.unsplash.com/photo-1565958011705-44e211f017f5?auto=format&fit=crop&w=800&q=80' },
          ],
          title: '😊 Bright Picks to Match Your Mood!',
        };
        break;

      case 'sad':
        themeConfig = {
          bg: 'bg-blue-50',
          text: 'text-blue-900',
          productImages: [
            { name: 'Comfort Blanket', img: 'https://images.unsplash.com/photo-1504198266285-165a16f9ab3f?auto=format&fit=crop&w=800&q=80' },
            { name: 'Cozy Socks', img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80' },
            { name: 'Soothing Tea', img: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=800&q=80' },
          ],
          title: '💙 Comfort & Calm Collections',
        };
        break;

      case 'angry':
        themeConfig = {
          bg: 'bg-red-50',
          text: 'text-red-900',
          productImages: [
            { name: 'Stress Relief Ball', img: 'https://images.unsplash.com/photo-1526401281623-356f8e8d43d1?auto=format&fit=crop&w=800&q=80' },
            { name: 'Cooling Eye Mask', img: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0641?auto=format&fit=crop&w=800&q=80' },
            { name: 'Aromatherapy Candle', img: 'https://images.unsplash.com/photo-1618354691790-1a24b7a56e57?auto=format&fit=crop&w=800&q=80' },
          ],
          title: '🔥 Quick Relief Products',
        };
        break;

      case 'tired':
        themeConfig = {
          bg: 'bg-gray-50',
          text: 'text-gray-700',
          productImages: [
            { name: 'Sleep Eye Mask', img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80' },
            { name: 'Lavender Pillow Spray', img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80' },
            { name: 'Soft Pajama Set', img: 'https://images.unsplash.com/photo-1556911073-52527ac43763?auto=format&fit=crop&w=800&q=80' },
          ],
          title: '😴 Recharge Your Energy',
        };
        break;

      default:
        themeConfig = {
          bg: 'bg-white',
          text: 'text-gray-800',
          productImages: [
            { name: 'Trending Earbuds', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
            { name: 'Modern Watch', img: 'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=800&q=80' },
            { name: 'Classic Shoes', img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80' },
          ],
          title: '🛍️ Popular Picks for You',
        };
    }

    setTheme(themeConfig);
    setMood(detectedMood);
  };

  return (
    <div className={`container mx-auto p-6 ${theme.bg} min-h-screen transition-all duration-500`}>
      <header className="mb-6">
        <h1 className={`text-3xl font-bold ${theme.text}`}>{theme.title}</h1>
        <p className="text-sm text-gray-600">AI suggestions based on mood + analytics</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`md:col-span-2 p-4 rounded-2xl shadow-sm ${theme.bg}`}>
          <h2 className={`text-xl font-semibold mb-4 ${theme.text}`}>Products / Content</h2>
          <div className="grid grid-cols-2 gap-4">
            {theme.productImages.map((p, i) => (
              <div
                key={i}
                onClick={() => setSelectedProduct(p)}
                className="cursor-pointer rounded-lg border p-3 bg-white hover:shadow-lg hover:scale-[1.02] transition-all"
              >
                <img src={p.img} alt={p.name} className="h-28 w-full object-cover rounded mb-2" />
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-gray-500">Mood-based recommendation</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm">
          <AssistantPanel onMoodDetected={updateTheme} />
        </div>
      </div>

      {/* Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
            <img
              src={selectedProduct.img}
              alt={selectedProduct.name}
              className="rounded-lg mb-4 h-48 w-full object-cover"
            />
            <h3 className="text-2xl font-bold mb-2">{selectedProduct.name}</h3>
            <p className="text-gray-600 mb-4">
              This product is specially curated for your current mood! Perfect choice to match your vibe 💫
            </p>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setSelectedProduct(null)}
              >
                Close
              </button>
              <button className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
