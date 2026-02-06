function futureTyping(selector, speed = 80) {
  const el = document.querySelector(selector);
  const text = el.textContent;
  el.textContent = "";
  let i = 0;

  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

futureTyping(".future-title", 70);
futureTyping(".future-text", 25);
          

const shareBtn = document.getElementById('shareBtn');
shareBtn.addEventListener('click', async (e) => {
  e.preventDefault(); // لمنع الرابط من تنفيذ أي أمر افتراضي

  if (navigator.share) {
    try {
      await navigator.share({
        title: document.title, // هياخد عنوان الصفحة الحالية
        url: window.location.href // هياخد رابط الصفحة الحالية
      });
    } catch (err) {
      console.log('تم إلغاء المشاركة');
    }
  } else {
    // حل بديل للمتصفحات التي لا تدعم الميزة (مثل نسخ الرابط)
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert("تم نسخ الرابط للحافظة لأن متصفحك لا يدعم المشاركة المباشرة.");
  }
});
