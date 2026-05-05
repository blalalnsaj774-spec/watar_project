export default function Topic1() {
  return (
    <article className="max-w-4xl mx-auto p-6 rtl" dir="rtl">
      <header className="bg-blue-600 text-white p-6 rounded-2xl mb-8">
        <h1 className="text-3xl font-bold">الموضوع: الموارد</h1>
        <p className="mt-2">الهدف: التعرف علي الموارد وانواعها</p>
      </header>

      <section className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-green-500">
          <h2 className="text-2xl font-bold text-green-700 mb-3">الموارد الحرة</h2>
          <p className="text-lg">هي الموارد الموجودة بكميات غير محددة وتفي حاجات السكان ولا تسبب مشكلة.</p>
          <ul className="list-disc list-inside mt-2 text-slate-600">
            <li>المياة المالحة</li>
            <li>الهواء</li>
            <li>أشعة الشمس</li>
          </ul>
        </div>
<div className="my-6 flex justify-center">
  <img 
    src="/image/water-resources.jpg" 
    alt="شرح الموارد" 
    className="rounded-lg shadow-md max-w-full h-auto border-2 border-blue-200"
  />
</div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-red-500">
          <h2 className="text-2xl font-bold text-red-700 mb-3">الموارد النادرة</h2>
          <p className="text-lg">هي الموارد التي لا تكفي اشباع حاجات السكان وندرتها تسبب مشكلة.</p>
          <ul className="list-disc list-inside mt-2 text-slate-600">
            <li>المياة العذبة</li>
            <li>مصادر الطاقة</li>
          </ul>
        </div>
      </section>
    </article>
  );
}