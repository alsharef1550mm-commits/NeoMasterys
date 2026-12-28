import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | NeoMasterys",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-6 py-16 md:px-10" dir="rtl">
      <h1 className="text-3xl font-bold tracking-tight">سياسة الخصوصية</h1>
      <p className="text-sm text-muted-foreground">آخر تحديث: ديسمبر 2026 — NeoMasterys</p>
      <div className="space-y-4 text-sm leading-7 text-muted-foreground">
        <p>
          تلتزم <strong>NeoMasterys</strong> بحماية خصوصية بيانات عملائها ومشاريعهم. نجمع فقط البيانات الضرورية
          لتقديم الخدمة وتوثيق العقود (الاسم الكامل، البريد الإلكتروني، رقم الجوال، واسم الجهة إن وُجد).
        </p>
        <h2 className="text-base font-bold text-foreground">1. استخدام البيانات</h2>
        <p>
          تُستخدم بيانات التواصل (البريد الإلكتروني ورقم الجوال) حصراً للتواصل حول المشروع، إصدار العقود الإلكترونية
          والفواتير، وتوثيق موافقة العميل على بنود الاتفاق.
        </p>
        <h2 className="text-base font-bold text-foreground">2. سرية بيانات المشاريع ونماذج الذكاء الاصطناعي</h2>
        <p>
          تبقى جميع البيانات والملفات والنماذج الخاصة بالعميل سرّية بالكامل ولا تُشارك مع أي طرف ثالث أو تُستخدم لتدريب
          نماذج عامة دون موافقة خطية مسبقة من العميل.
        </p>
        <h2 className="text-base font-bold text-foreground">3. حفظ البيانات وحقوق العميل</h2>
        <p>
          يحق للعميل طلب تحديث بياناته أو حذف حسابه في أي وقت، مع الاحتفاظ بسجلات العقود والفواتير للالتزامات النظامية
          والمحاسبية.
        </p>
      </div>
    </article>
  );
}
