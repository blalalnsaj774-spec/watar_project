import Link from 'next/link';

export default function TopicsPage() {
  // هذه البيانات مستخرجة من ملف تحليل المحتوى الخاص بك[cite: 1]
  const topics = [
    { id: 1, title: "الموارد وأنواعها", icon: "💎", href: "/topic1", desc: "الموارد الحرة والنادرة" },
    { id: 2, title: "المياه العذبة في مصر", icon: "💧", href: "/topic2", desc: "نهر النيل والأمطار والجوفية" },
    { id: 3, title: "المياه المالحة في مصر", icon: "🌊", href: "/topic3", desc: "البحار والبحيرات المالحة" },
    { id: 4, title: "محطات التحلية", icon: "🏭", href: "/topic4", desc: "أكبر محطات التحلية في العالم" }
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 rtl" dir="rtl">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-10">فهرس الموضوعات التعليمية</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {topics.map((topic) => (
          <Link key={topic.id} href={topic.href} className="group transition-all">
            <div className="bg-white p-8 rounded-3xl border-2 border-slate-100 shadow-sm group-hover:border-blue-500 group-hover:shadow-xl flex items-center gap-6">
              <div className="text-5xl bg-blue-50 w-20 h-20 flex items-center justify-center rounded-2xl group-hover:bg-blue-600 group-hover:rotate-6 transition-all">
                {topic.icon}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">{topic.title}</h2>
                <p className="text-slate-500 text-sm mt-1">{topic.desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}