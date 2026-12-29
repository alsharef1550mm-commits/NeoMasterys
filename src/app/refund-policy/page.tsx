import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سياسة الاسترجاع | NeoMasterys",
};

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-6 py-16 md:px-10" dir="rtl">
      <h1 className="text-3xl font-bold tracking-tight">سياسة الاسترجاع وإلغاء الخدمات</h1>
      <p className="text-sm text-muted-foreground">آخر تحديث: ديسمبر 2026 — NeoMasterys</p>
      <div className="space-y-4 text-sm leading-7 text-muted-foreground">
        <p>
          في <strong>NeoMasterys</strong> نؤمن بأن نجاح العميل وجودة المخرجات هما المعيار الأول.
        </p>
        <h2 className="text-base font-bold text-foreground">1. القاعدة العامة للاسترجاع</h2>
        <p>
          <strong>يُسمح باسترجاع المبلغ المدفوع في حال عدم الاستفادة من العمل المسلَّم</strong> أو عدم مطابقته للنطاق
          المتفق عليه، وذلك <strong>بخلاف الاتفاقات الخاصة المنصوص عليها في اتفاق الخدمة الخاصة</strong> الموقَّع إلكترونياً
          بين الطرفين.
        </p>
        <h2 className="text-base font-bold text-foreground">2. أولوية اتفاق الخدمة الخاصة</h2>
        <p>
          عند وجود اتفاق خاص مصادق عليه عبر بوابة العملاء يتضمن شروط تسليم أو معالم دفع أو بنود استرجاع مخصصة،
          تسري بنود ذلك الاتفاق كمرجع أساسي بين الطرفين.
        </p>
        <h2 className="text-base font-bold text-foreground">3. آلية طلب الاسترجاع</h2>
        <p>
          يُقدَّم طلب الاسترجاع عبر البريد الإلكتروني أو بوابة العملاء مع توضيح سبب عدم الاستفادة، وتُراجَع الحالة
          وتُعالَج الحوالة خلال 7 إلى 14 يوم عمل من تاريخ الاعتماد.
        </p>
      </div>
    </article>
  );
}
