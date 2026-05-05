export default function Topic4() {
  return (
    <article className="max-w-4xl mx-auto p-6 rtl" dir="rtl">
      <header className="bg-indigo-700 text-white p-8 rounded-3xl mb-8 shadow-lg text-center">
        <h1 className="text-3xl font-bold">محطات التحلية في مصر</h1>
        <p className="mt-2 text-indigo-100 italic">مستقبل المياه العذبة</p>
      </header>

      <div className="bg-amber-50 border-r-8 border-amber-400 p-6 rounded-xl mb-8">
        <h2 className="text-xl font-bold text-amber-900 mb-2">ما هي وظيفة محطات التحلية؟</h2>
        <p className="text-lg">تعمل على تحويل المياة المالحة الي مياة عذبة صالحة للاستخدامات البشرية.</p>
      </div>

      <div className="grid gap-6">
        <h2 className="text-2xl font-bold text-slate-800">أين توجد هذه المحطات؟</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["البحر الاحمر", "الاسماعيلية", "السويس"].map((city) => (
            <div key={city} className="bg-white p-6 rounded-2xl shadow-sm text-center border hover:shadow-md transition-shadow">
              <span className="text-3xl mb-2 block">🏭</span>
              <span className="font-bold text-slate-700">محافظة {city}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 p-8 bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-3xl text-center shadow-xl">
          <h3 className="text-xl mb-2">معلومة هامة ⭐</h3>
          <p className="text-2xl font-bold italic">
            تعد محطة <span className="underline decoration-amber-400">العين السخنة</span> من اكبر محطات التحلية في العالم.
          </p>
        </div>
      </div>
    </article>
  );
}