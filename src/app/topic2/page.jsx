export default function Topic2() {
  return (
    <article className="max-w-4xl mx-auto p-6 rtl" dir="rtl">
      <header className="bg-cyan-600 text-white p-8 rounded-3xl mb-8 shadow-lg">
        <h1 className="text-3xl font-bold">الموضوع: المياة العذبة في مصر</h1>
        <p className="mt-2 text-cyan-50">الهدف: التعرف علي مساحة المياة العذبة وانواعها</p>
      </header>

      <div className="grid gap-6">
        <section className="bg-white p-6 rounded-2xl border-r-8 border-blue-400 shadow-sm">
          <h2 className="text-2xl font-bold text-blue-800 mb-3">نهر النيل</h2>
          <p className="text-lg leading-relaxed">
            يعتبر الشريان الرئيسي للحياة، حيث يمد مصر بنحو <span className="font-bold text-blue-600">55,5 مليار متر مكعب</span> من المياه سنوياً.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-6">
          <section className="bg-white p-6 rounded-2xl border-r-8 border-cyan-400 shadow-sm">
            <h2 className="text-xl font-bold text-cyan-800 mb-2">الامطار الشتوية</h2>
            <p>تعتمد عليها الزراعة في الساحل الشمالي، لكن لا يمكن الاعتماد عليها كلياً لأن كميتها تختلف من عام لآخر.</p>
          </section>

          <section className="bg-white p-6 rounded-2xl border-r-8 border-teal-400 shadow-sm">
            <h2 className="text-xl font-bold text-teal-800 mb-2">المياه الجوفية العذبة</h2>
            <p>تعتمد عليها الحياة في الواحات المصرية، وتمتلك مصر العديد من الخزانات الجوفية الضخمة.</p>
          </section>
        </div>
      </div>
    </article>
  );
}