import React, { useState } from 'react';
import { Key, X } from 'lucide-react';

interface ApiKeyModalProps {
  onApiKeySet: (apiKey: string) => void;
}

export function ApiKeyModal({ onApiKeySet }: ApiKeyModalProps) {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      onApiKeySet(apiKey.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
              <Key size={20} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">API Anahtarı Gerekli</h2>
          </div>
          
          <p className="text-gray-600 mb-6 leading-relaxed">
            Google Gemini API'sini kullanmak için API anahtarınızı girin. 
            Anahtarınız sadece bu oturumda saklanır ve güvenlidir.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Google Gemini API anahtarınızı girin"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                required
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showKey ? 'Gizle' : 'Göster'}
              </button>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-blue-800">
                <strong>API anahtarı nasıl alınır:</strong>
                <br />
                1. <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">Google AI Studio</a>'ya gidin
                <br />
                2. "Create API Key" butonuna tıklayın
                <br />
                3. Anahtarınızı kopyalayıp buraya yapıştırın
              </p>
            </div>
            
            <button
              type="submit"
              disabled={!apiKey.trim()}
              className="w-full p-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl hover:from-purple-600 hover:to-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
            >
              Sohbeti Başlat
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}