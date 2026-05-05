"use client";
import { useState } from 'react';

export default function ExamPage() {
  const [score, setScore] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      id: 1,
      q: "الموارد التي توجد بكميات غير محددة ولا تسبب مشكلة تسمى موارد...؟",
      options: ["نادرة", "حرة", "محدودة"],
      ans: "حرة"
    },
    {
      id: 2,
      q: "يمد نهر النيل مصر سنوياً بنحو كم مليار متر مكعب من المياه؟",
      options: ["55.5", "45.5", "65.5"],
      ans: "55.5"
    },
    {
      id: 3,
      q: "تعتمد الزراعة في الساحل الشمالي لمصر على مياه...؟",
      options: ["نهر النيل", "الأمطار الشتوية", "المياه الجوفية"],
      ans: "الأمطار الشتوية"
    },
    {
      id: 4,
      q: "من البحيرات المالحة الموجودة على ساحل البحر المتوسط بحيرة...؟",
      options: ["ناصر", "البردويل", "قارون"],
      ans: "البردويل"
    },
    {
      id: 5,
      q: "تعتمد الحياة في الواحات المصرية بشكل أساسي على...؟",
      options: ["نهر النيل", "المياه الجوفية العذبة", "الأمطار"],
      ans: "المياه الجوفية العذبة"
    },
    {
      id: 6,
      q: "ما هي أكبر محطة تحلية مياه في العالم؟",
      options: ["محطة الإسماعيلية", "محطة السويس", "محطة العين السخنة"],
      ans: "محطة العين السخنة"
    },
    {
      id: 7,
      q: "تعتبر المياه العذبة ومصادر الطاقة من الموارد...؟",
      options: ["الحرة", "النادرة", "المتجددة دائماً"],
      ans: "النادرة"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    let tempScore = 0;

    questions.forEach((question) => {
      if (formData.get(`q${question.id}`) === question.ans) {
        tempScore++;
      }
    });

    setScore(tempScore);
    setShowResult(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 rtl" dir="rtl">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-bold text-blue-800">اختبار الموارد المائية في مصر 📝</h1>
        <p className="text-slate-500 mt-2">أجب عن جميع الأسئلة التالية لقياس مستوى تحصيلك الدراسي</p>
      </header>

      {showResult && (
        <div className="mb-8 p-6 bg-blue-600 text-white rounded-2xl text-center shadow-xl animate-bounce">
          <h2 className="text-2xl font-bold">نتيجتك النهائية هي: {score} من {questions.length}</h2>
          <p className="mt-2">{score >= 5 ? "ممتاز! أنت بطل في الدراسات الاجتماعية 🌟" : "حاول مرة أخرى، يمكنك التفوق! 💪"}</p>
          <button onClick={() => window.location.reload()} className="mt-4 bg-white text-blue-600 px-4 py-2 rounded-lg font-bold text-sm">إعادة الاختبار</button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((item, index) => (
          <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-lg font-bold text-slate-800 mb-4">
              <span className="text-blue-600 ml-2">{index + 1}.</span> {item.q}
            </p>
            <div className="grid gap-3">
              {item.options.map((opt) => (
                <label key={opt} className="flex items-center p-3 border rounded-xl hover:bg-blue-50 cursor-pointer transition-colors">
                  <input type="radio" name={`q${item.id}`} value={opt} required className="ml-3 w-4 h-4 text-blue-600" />
                  <span className="text-slate-700">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all transform active:scale-95">
          إنهاء الاختبار وعرض النتيجة
        </button>
      </form>
    </div>
  );
}