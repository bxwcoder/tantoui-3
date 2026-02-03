import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchForm from './components/SearchForm';
import ResultCard from './components/ResultCard';
import { fetchOnDutyDoctors } from './services/gemini';
import { DoctorInfo } from './types';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [results, setResults] = useState<DoctorInfo[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (pref: string) => {
    setLoading(true);
    setResults([]);
    const data = await fetchOnDutyDoctors(pref);
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="min-h-dvh flex flex-col pt-safe pb-safe">
      <Header />
      
      <main className="flex-1 p-4 mt-16 mb-20">
        <div className="max-w-md mx-auto space-y-6">
          <section>
            <h2 className="text-xl font-bold mb-4">地域から探す</h2>
            <SearchForm onSearch={handleSearch} disabled={loading} />
          </section>

          <section className="space-y-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin mb-2" />
                <p>最新の情報を取得中...</p>
              </div>
            ) : (
              results.map((doc, i) => <ResultCard key={i} doctor={doc} />)
            )}
            {!loading && results.length === 0 && (
              <p className="text-center text-slate-400 py-12">
                都道府県を選択して検索してください
              </p>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;