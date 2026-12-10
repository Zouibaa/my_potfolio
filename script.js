// 1) قائمة الهاتف ------------------------------------------------
const menuBtn = document.getElementById('menuBtn'); // نجلب زر ☰
const menu = document.getElementById('menu'); // نجلب القائمة
menuBtn.addEventListener('click', () => menu.classList.toggle('open')); // النقر يضيف/يزيل الكلاس open فتظهر القائمة أو تختفي

// 2) تكبير الصور عند النقر ----------------------------------------
const box = document.getElementById('lightbox'); // النافذة المخفية
const boxImg = box.querySelector('img'); // الصورة داخلها
document.querySelectorAll('[data-zoom]').forEach((img) => { // كل صورة عليها data-zoom
  img.addEventListener('click', () => { // عند النقر عليها
    boxImg.src = img.src; // ننسخ مصدرها للصورة الكبيرة
    box.classList.add('open'); // نُظهر النافذة
  });
});
box.addEventListener('click', () => box.classList.remove('open')); // النقر على النافذة يغلقها

// 3) نموذج التواصل (يوجد في صفحة contact فقط) ---------------------
const form = document.getElementById('contactForm'); // نبحث عن النموذج
if (form) { // نكمل فقط إن وُجد في هذه الصفحة، وإلا حدث خطأ في الصفحات الأخرى
  const MY_EMAIL = 'med.zouibaa@gmail.com'; // ← غيّر هذا إلى بريدك الحقيقي
  form.addEventListener('submit', (e) => { // عند الضغط على إرسال
    e.preventDefault(); // نمنع إعادة تحميل الصفحة
    const nom = document.getElementById('nom').value; // الاسم
    const email = document.getElementById('email').value; // البريد
    const msg = document.getElementById('msg').value; // الرسالة
    const body = encodeURIComponent(msg + '\n\n' + nom + ' (' + email + ')'); // نجهّز النص ليصلح داخل الرابط
    location.href = 'mailto:' + MY_EMAIL + '?subject=' + encodeURIComponent('Contact depuis le portfolio') + '&body=' + body; // نفتح تطبيق البريد برسالة جاهزة
  });
}

// 4) سنة التذييل -------------------------------------------------
document.getElementById('year').textContent = new Date().getFullYear(); // السنة الحالية تلقائيًا
