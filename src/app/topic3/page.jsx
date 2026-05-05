export default function Topic3() {
  const lakes = ["البردويل", "المنزلة", "البرلس", "إدكو"];

  return (
    <article className="max-w-4xl mx-auto p-6 rtl" dir="rtl">
      <header className="bg-blue-800 text-white p-8 rounded-3xl mb-8 shadow-lg">
        <h1 className="text-3xl font-bold">الموضوع: المياة المالحة في مصر</h1>
        <p className="mt-2 text-blue-100">الهدف: التعرف علي اماكن استخراج المياة المالحة</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">البحار والخلجان</h2>
          <ul className="space-y-3">
            {["البحر المتوسط", "البحر الاحمر", "خليجي السويس والعقبة"].map((item) => (
              <li key={item} className="flex items-center p-4 bg-blue-50 rounded-xl font-medium text-blue-900">
                <span className="ml-3 text-2xl">🌊</span> {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">البحيرات المالحة</h2>
          <p className="text-slate-600 mb-4 text-sm underline">تقع على ساحل البحر المتوسط:</p>
          <div className="grid grid-cols-2 gap-3">
            {lakes.map((lake) => (
              <div key={lake} className="text-center p-4 bg-white border-2 border-blue-100 rounded-xl hover:border-blue-400 transition-colors">
                <span className="font-bold text-blue-700">{lake}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}