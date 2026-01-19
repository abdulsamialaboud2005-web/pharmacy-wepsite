// جدول الصيدليات المناوبة الرسمي من نقابة الصيادلة - مدينة الباب
// الجدول يبدأ من 11/1 حتى 5/2
const pharmacySchedule = [
    { date: "11/1", day: "السبت", name: "الرحاب", location: "الحي الشرقي", phone: "يرجى الاتصال بالنقابة" },
    { date: "12/1", day: "الأحد", name: "المياس", location: "الجسر القديم", phone: "يرجى الاتصال بالنقابة" },
    { date: "13/1", day: "الإثنين", name: "الشرقاوي", location: "الحي الشرقي", phone: "يرجى الاتصال بالنقابة" },
    { date: "14/1", day: "الثلاثاء", name: "الجراح", location: "المدينة", phone: "يرجى الاتصال بالنقابة" },
    { date: "15/1", day: "الأربعاء", name: "محمد - الإيمان", location: "الخضراء", phone: "يرجى الاتصال بالنقابة" },
    { date: "16/1", day: "الخميس", name: "العلوش - الأقحوان - الشمس", location: "المدينة", phone: "يرجى الاتصال بالنقابة" },
    { date: "17/1", day: "الجمعة", name: "الشهد - عصر المدينة", location: "السيت", phone: "يرجى الاتصال بالنقابة" },
    { date: "18/1", day: "السبت", name: "الماراثون", location: "الجسر القديم", phone: "يرجى الاتصال بالنقابة" },
    { date: "19/1", day: "الأحد", name: "إيلاف - أغادير", location: "الجراح - البويح", phone: "يرجى الاتصال بالنقابة" },
    { date: "20/1", day: "الإثنين", name: "باسل - قاسيون", location: "الخضراء", phone: "يرجى الاتصال بالنقابة" },
    { date: "21/1", day: "الثلاثاء", name: "الشمس - البركة", location: "حي الشرق", phone: "يرجى الاتصال بالنقابة" },
    { date: "22/1", day: "الأربعاء", name: "منهل - المحور", location: "الخضراء", phone: "يرجى الاتصال بالنقابة" },
    { date: "23/1", day: "الخميس", name: "العيش - الحكمة - الشفاء", location: "المدينة", phone: "يرجى الاتصال بالنقابة" },
    { date: "24/1", day: "الجمعة", name: "الإيمان - الرحيل", location: "حي الشمال", phone: "يرجى الاتصال بالنقابة" },
    { date: "25/1", day: "السبت", name: "البر - الياسين", location: "السوق", phone: "يرجى الاتصال بالنقابة" },
    { date: "26/1", day: "الأحد", name: "الرازي - الصديق", location: "المركز", phone: "يرجى الاتصال بالنقابة" },
    { date: "27/1", day: "الإثنين", name: "الأمل - السعادة", location: "حي الجنوب", phone: "يرجى الاتصال بالنقابة" },
    { date: "28/1", day: "الثلاثاء", name: "السورية - علي الأحمد", location: "الشارع الرئيسي", phone: "يرجى الاتصال بالنقابة" },
    { date: "29/1", day: "الأربعاء", name: "الأنوار - الحياة", location: "الساحة", phone: "يرجى الاتصال بالنقابة" },
    { date: "30/1", day: "الخميس", name: "المصطفى - القدس - الألب", location: "المدينة", phone: "يرجى الاتصال بالنقابة" },
    { date: "31/1", day: "الجمعة", name: "الملاذ - الدولية", location: "السوق المركزي", phone: "يرجى الاتصال بالنقابة" },
    { date: "1/2", day: "السبت", name: "محمود - القادوس", location: "حي الغرب", phone: "يرجى الاتصال بالنقابة" },
    { date: "2/2", day: "الأحد", name: "التحامي - العميان", location: "الشارع العام", phone: "يرجى الاتصال بالنقابة" },
    { date: "3/2", day: "الإثنين", name: "مصعب - المركزية", location: "وسط المدينة", phone: "يرجى الاتصال بالنقابة" },
    { date: "4/2", day: "الثلاثاء", name: "الاستدار - عمر", location: "الميدان", phone: "يرجى الاتصال بالنقابة" },
    { date: "5/2", day: "الأربعاء", name: "الأولى - حوران", location: "حي الشرق", phone: "يرجى الاتصال بالنقابة" }
];

// أسماء الأيام والأشهر بالعربية
const days = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

// متغير لتخزين التاريخ المعروض حالياً
let currentDisplayDate = new Date();

// دالة لتحديث معلومات الصيدلية حسب التاريخ
function updatePharmacyDisplay(date) {
    const currentDay = date.getDate();
    const currentMonth = date.getMonth() + 1;
    const currentDateStr = `${currentDay}/${currentMonth}`;
    
    // عرض التاريخ واليوم
    const dayName = days[date.getDay()];
    const monthName = months[date.getMonth()];
    const year = date.getFullYear();
    
    document.getElementById('currentDay').textContent = dayName;
    document.getElementById('currentDate').textContent = `${currentDay} ${monthName} ${year}`;
    
    // البحث عن الصيدلية المناوبة
    const todayPharmacy = pharmacySchedule.find(p => p.date === currentDateStr);
    
    if (todayPharmacy) {
        document.getElementById('pharmacyName').textContent = todayPharmacy.name;
        document.getElementById('pharmacyLocation').textContent = todayPharmacy.location;
        document.getElementById('pharmacyPhone').textContent = todayPharmacy.phone;
    } else {
        document.getElementById('pharmacyName').textContent = "لا توجد بيانات لهذا اليوم";
        document.getElementById('pharmacyLocation').textContent = "يرجى التواصل مع نقابة الصيادلة";
        document.getElementById('pharmacyPhone').textContent = "-";
    }
}

// دالة لتحديث معلومات الصيدلية المناوبة اليوم
function updateCurrentPharmacy() {
    currentDisplayDate = new Date();
    updatePharmacyDisplay(currentDisplayDate);
}

// دالة لعرض الجدول الكامل
function displayScheduleTable() {
    const scheduleTable = document.getElementById('scheduleTable');
    const now = new Date();
    const currentDateStr = `${now.getDate()}/${now.getMonth() + 1}`;
    
    // إضافة رأس الجدول
    let tableHTML = `
        <div class="schedule-row header">
            <div>التاريخ</div>
            <div>الصيدلية</div>
            <div>الموقع</div>
        </div>
    `;
    
    // إضافة صفوف الجدول
    pharmacySchedule.forEach(pharmacy => {
        const isCurrentDay = pharmacy.date === currentDateStr;
        const rowClass = isCurrentDay ? 'schedule-row current' : 'schedule-row';
        
        tableHTML += `
            <div class="${rowClass}">
                <div class="schedule-date">${pharmacy.date} - ${pharmacy.day}</div>
                <div class="schedule-name">${pharmacy.name}</div>
                <div class="schedule-location">${pharmacy.location}</div>
            </div>
        `;
    });
    
    scheduleTable.innerHTML = tableHTML;
}

// أزرار التنقل
document.addEventListener('DOMContentLoaded', function() {
    updateCurrentPharmacy();
    displayScheduleTable();
    
    // زر اليوم السابق
    document.getElementById('prevDay').addEventListener('click', function() {
        currentDisplayDate.setDate(currentDisplayDate.getDate() - 1);
        updatePharmacyDisplay(currentDisplayDate);
    });
    
    // زر اليوم الحالي
    document.getElementById('todayBtn').addEventListener('click', function() {
        currentDisplayDate = new Date();
        updatePharmacyDisplay(currentDisplayDate);
    });
    
    // زر اليوم التالي
    document.getElementById('nextDay').addEventListener('click', function() {
        currentDisplayDate.setDate(currentDisplayDate.getDate() + 1);
        updatePharmacyDisplay(currentDisplayDate);
    });
    
    // تحديث المعلومات كل دقيقة
    setInterval(function() {
        const now = new Date();
        if (now.toDateString() === currentDisplayDate.toDateString()) {
            updateCurrentPharmacy();
        }
    }, 60000);
});