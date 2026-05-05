import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 rtl" dir="rtl">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-extrabold text-blue-900 mb-6">منصة الموارد المائية</h1>
        <p className="text-xl text-slate-600 mb-10">
          مرحباً بك! هذه المنصة مصممة لمساعدة طلاب الصف الخامس على استكشاف أنواع الموارد المائية في مصر وكيفية الحفاظ عليها.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/topic1" className="p-6 bg-white border-2 border-blue-500 rounded-2xl hover:bg-blue-50 transition-all shadow-sm">
            <span className="text-3xl mb-2 block">💧</span>
            <h2 className="font-bold text-blue-700">ابدأ الرحلة التعليمية</h2>
            <p className="text-sm text-slate-500">تعرف على الموارد الحرة والنادرة</p>
          </Link>
          
          <Link href="/about" className="p-6 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all shadow-md">
            <span className="text-3xl mb-2 block">ℹ️</span>
            <h2 className="font-bold">عن المنصة</h2>
            <p className="text-sm text-blue-100">أهداف المشروع وفريق العمل</p>
          </Link>
        </div>
      </div>
    </div>
  );
}