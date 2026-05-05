export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto p-8 rtl text-right" dir="rtl">
      <header className="mb-12 border-b-2 border-blue-100 pb-6">
        <h1 className="text-4xl font-bold text-blue-800">حول المنصة التعليمية</h1>
      </header>

      <section className="space-y-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border-r-8 border-blue-500">
          <h2 className="text-2xl font-bold text-slate-800 mb-4 font-sans">أهدافنا التعليمية</h2>
          <ul className="space-y-4 text-lg text-slate-700">
            <li>✅ تعريف الطلاب بمفهوم الموارد وأنواعها المختلفة.</li>
            <li>✅ التمييز بين الموارد الحرة (مثل الهواء والشمس) والموارد النادرة (مثل المياه العذبة).</li>
            <li>✅ تسليط الضوء على أهمية محطات التحلية في مصر، مثل محطة العين السخنة.</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 text-center">
          <div className="p-4 bg-slate-100 rounded-lg">
            <h3 className="font-bold text-blue-700 mb-2">الفئة المستهدفة</h3>
            <p>طلاب الصف الخامس الابتدائي في مادة الدراسات الاجتماعية.</p>
          </div>
          <div className="p-4 bg-slate-100 rounded-lg">
            <h3 className="font-bold text-blue-700 mb-2">الأدوات المستخدمة</h3>
            <p>Next.js 16, React 19, Tailwind CSS 4</p>
          </div>
        </div>
      </section>
      
      <footer className="mt-12 text-center text-slate-400 text-sm">
        تم تطوير هذا المشروع لتعزيز التعلم التفاعلي باستخدام أحدث تقنيات الويب.
      </footer>
    </div>
  );
}