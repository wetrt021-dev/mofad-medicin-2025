// Data Definitions (Arabic)
const studentData = [
    { id: 240311791, code: 'WAD11791', name: 'ودود لؤي الشعبان', father: 'لؤي', mother: 'مجدولين', university: 'حمص', nationalId: '04080040026', academicId: '8135', nationality: 'عربي سوري', gender: 'ذكر', secAvg2400: 2349, grades: { physics: 81, chemistry: 88, english1: 67, biology: 91, history: 91, genetics: 94, statistics: 85, english2: 70, anatomy: 90, physiology: 86 } },
    { id: 240314159, code: 'HOD14159', name: 'هود غياث قصراوي', father: 'غياث', mother: 'نادين', university: 'حمص', nationalId: '04140072039', academicId: '8211', nationality: 'عربي سوري', gender: 'ذكر', secAvg2400: 2377, grades: { physics: 75, chemistry: 67, english1: 74, biology: 78, history: 86, genetics: 86, statistics: 81, english2: 87, anatomy: 83, physiology: 80 } },
    { id: 240314160, code: 'HOD14160', name: 'هود ماجد شحود', father: 'ماجد', mother: 'جميلة', university: 'حمص', nationalId: '04140061505', academicId: '8124', nationality: 'عربي سوري', gender: 'ذكر', secAvg2400: 2339, grades: { physics: 65, chemistry: 70, english1: 65, biology: 58, history: 62, genetics: 85, statistics: 70, english2: 75, anatomy: 83, physiology: 65 } },
    { id: 240318976, code: 'HIA18976', name: 'هيا أسامة الديب', father: 'أسامة', mother: 'ايمان', university: 'حمص', nationalId: '04010965989', academicId: '7719', nationality: 'عربي سوري', gender: 'انثى', secAvg2400: 2342, grades: { physics: 73, chemistry: 60, english1: 83, biology: 78, history: 70, genetics: 61, statistics: 68, english2: 86, anatomy: 53, physiology: 60 } }
];

const practicalGradesData = [
    { studentId: 240311791, subject: 'الفيزيولوجيا الطبية', activities: 10, quiz: 9, exam: 10 },
    { studentId: 240314159, subject: 'الفيزيولوجيا الطبية', activities: 10, quiz: 4, exam: 10 },
    { studentId: 240314160, subject: 'الفيزيولوجيا الطبية', activities: 8, quiz: 7, exam: 8 },
    { studentId: 240318976, subject: 'الفيزيولوجيا الطبية', activities: 10, quiz: 9, exam: 8 },
    { studentId: 240311791, subject: 'التشريح العام', activities: 10, quiz: 7, exam: 7 },
    { studentId: 240314159, subject: 'التشريح العام', activities: 8, quiz: 8, exam: 5 },
    { studentId: 240314160, subject: 'التشريح العام', activities: 8, quiz: 6, exam: 8 },
    { studentId: 240318976, subject: 'التشريح العام', activities: 9, quiz: 9, exam: 8 },
    { studentId: 240311791, subject: 'الفيزياء الطبية', activities: 8, quiz: 10, exam: 8 },
    { studentId: 240314159, subject: 'الفيزياء الطبية', activities: 7, quiz: 2, exam: 8 },
    { studentId: 240314160, subject: 'الفيزياء الطبية', activities: 7, quiz: 8, exam: 7 },
    { studentId: 240318976, subject: 'الفيزياء الطبية', activities: 8, quiz: 3, exam: 3 },
    { studentId: 240311791, subject: 'الكيمياء', activities: 10, quiz: 7, exam: 8 },
    { studentId: 240314159, subject: 'الكيمياء', activities: 10, quiz: 8, exam: 6 },
    { studentId: 240314160, subject: 'الكيمياء', activities: 10, quiz: 9, exam: 6 },
    { studentId: 240318976, subject: 'الكيمياء', activities: 10, quiz: 10, exam: 6 },
    { studentId: 240311791, subject: 'بيولوجيا الخليّة', activities: 10, quiz: 9, exam: 9 },
    { studentId: 240314159, subject: 'بيولوجيا الخليّة', activities: 10, quiz: 1, exam: 2 },
    { studentId: 240314160, subject: 'بيولوجيا الخليّة', activities: 10, quiz: 5, exam: 6 },
    { studentId: 240318976, subject: 'بيولوجيا الخليّة', activities: 10, quiz: 6.5, exam: 6.5 }
];

const wishesList = [
    { code: 1, name: 'الطب البشري - عام', city: 'دمشق', acceptanceAvg: 90.89 },
    { code: 2, name: 'الطب البشري - عام', city: 'حلب', acceptanceAvg: 85.79 },
    { code: 3, name: 'الطب البشري - عام', city: 'اللاذقية', acceptanceAvg: 89.38 },
    { code: 4, name: 'الطب البشري - عام', city: 'طرطوس', acceptanceAvg: 90.701 },
    { code: 5, name: 'الطب البشري - عام', city: 'حمص', acceptanceAvg: 86.41 },
    { code: 6, name: 'الطب البشري - عام', city: 'حماه', acceptanceAvg: 88.46 },
    { code: 7, name: 'الطب البشري - عام', city: 'دير الزور', acceptanceAvg: 0 },
    { code: 8, name: 'طب الأسنان - عام', city: 'دمشق', acceptanceAvg: 84.95 },
    { code: 9, name: 'طب الأسنان - عام', city: 'حلب', acceptanceAvg: 83.037 },
    { code: 10, name: 'طب الأسنان - عام', city: 'اللاذقية', acceptanceAvg: 82.77 },
    { code: 11, name: 'طب الأسنان - عام', city: 'حمص', acceptanceAvg: 80.401 },
    { code: 12, name: 'طب الأسنان - عام', city: 'حماه', acceptanceAvg: 79.263 },
    { code: 13, name: 'طب الأسنان - عام', city: 'طرطوس', acceptanceAvg: 81.37 },
    { code: 14, name: 'طب الأسنان - عام', city: 'الحسكة', acceptanceAvg: 0 },
    { code: 15, name: 'الصيدلة - عام', city: 'دمشق', acceptanceAvg: 75.48 },
    { code: 16, name: 'الصيدلة - عام', city: 'حلب', acceptanceAvg: 68.769 },
    { code: 17, name: 'الصيدلة - عام', city: 'اللاذقية', acceptanceAvg: 72.77 },
    { code: 18, name: 'الصيدلة - عام', city: 'حمص', acceptanceAvg: 66.012 },
    { code: 19, name: 'الصيدلة - عام', city: 'حماه', acceptanceAvg: 67.99 },
    { code: 20, name: 'الصيدلة - عام', city: 'طرطوس', acceptanceAvg: 73.69 },
    { code: 21, name: 'الصيدلة - عام', city: 'الرقة', acceptanceAvg: 0 },
    { code: 22, name: 'الطب البشري – موازي', city: 'دمشق', acceptanceAvg: 88.95 },
    { code: 23, name: 'الطب البشري – موازي', city: 'حلب', acceptanceAvg: 83.85 },
    { code: 24, name: 'الطب البشري – موازي', city: 'اللاذقية', acceptanceAvg: 87.44 },
    { code: 25, name: 'الطب البشري – موازي', city: 'طرطوس', acceptanceAvg: 88.13 },
    { code: 26, name: 'الطب البشري – موازي', city: 'حمص', acceptanceAvg: 85.01 },
    { code: 27, name: 'الطب البشري – موازي', city: 'حماه', acceptanceAvg: 86.21 },
    { code: 29, name: 'طب الأسنان - موازي', city: 'دمشق', acceptanceAvg: 82.98 },
    { code: 30, name: 'طب الأسنان - موازي', city: 'حلب', acceptanceAvg: 81.58 },
    { code: 31, name: 'طب الأسنان - موازي', city: 'اللاذقية', acceptanceAvg: 80.9 },
    { code: 32, name: 'طب الأسنان - موازي', city: 'حمص', acceptanceAvg: 78.531 },
    { code: 33, name: 'طب الأسنان - موازي', city: 'حماه', acceptanceAvg: 77.393 },
    { code: 34, name: 'طب الأسنان - موازي', city: 'طرطوس', acceptanceAvg: 79.5 },
    { code: 36, name: 'الصيدلة - موازي', city: 'دمشق', acceptanceAvg: 68.5 },
    { code: 37, name: 'الصيدلة – موازي', city: 'حلب', acceptanceAvg: 0 },
    { code: 38, name: 'الصيدلة – موازي', city: 'اللاذقية', acceptanceAvg: 65.79 },
    { code: 39, name: 'الصيدلة – موازي', city: 'حمص', acceptanceAvg: 0 },
    { code: 40, name: 'الصيدلة – موازي', city: 'حماه', acceptanceAvg: 0 },
    { code: 41, name: 'الصيدلة – موازي', city: 'طرطوس', acceptanceAvg: 66.057 },
    { code: 43, name: 'الطب البشري – ملتزم', city: 'دمشق', acceptanceAvg: 78.98 },
    { code: 44, name: 'الطب البشري - ملتزم', city: 'حلب', acceptanceAvg: 75.875 },
    { code: 45, name: 'الطب البشري – ملتزم', city: 'اللاذقية', acceptanceAvg: 78.34 },
    { code: 46, name: 'الطب البشري – ملتزم', city: 'طرطوس', acceptanceAvg: 79.598 },
    { code: 47, name: 'الطب البشري – ملتزم', city: 'حمص', acceptanceAvg: 77.45 },
    { code: 48, name: 'الطب البشري - ملتزم', city: 'حماه', acceptanceAvg: 76.73 }
];

const gradeToText = (grade) => {
    const num = Math.floor(grade); // Get integer part
    if (num < 0 || num > 100) return 'خارج النطاق';
    if (num === 0) return 'صفر';
    
    const units = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
    const teens = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
    const tens = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
    const hundreds = ['', 'مئة', 'مئتان']; // Only up to 100 is needed

    if (num < 10) return units[num];
    if (num < 20) return teens[num - 10];
    if (num < 100) {
        const unit = num % 10;
        const ten = Math.floor(num / 10);
        return (unit !== 0 ? units[unit] + ' و' : '') + tens[ten];
    }
    if (num === 100) return 'مئة';
    return num.toString(); // Fallback for safety, though only up to 100 is expected for grades.
};

let currentStudent = null;

// --- Utility Functions ---

/**
 * Shows a custom modal message.
 * @param {string} message - The message to display.
 * @param {string} type - 'success' (green), 'error' (red), or 'info' (default, primary color).
 */
const showMessage = (message, type = 'info') => {
    const modal = document.getElementById('message-modal');
    const modalContent = modal.querySelector('.modal-content');
    const modalMessage = document.getElementById('modal-message');

    modalMessage.innerHTML = message;

    // Reset classes
    modalContent.classList.remove('success-modal', 'error-modal', 'info-modal');

    if (type === 'success') {
        modalContent.style.borderColor = 'var(--secondary-color)';
        modalMessage.style.color = 'var(--secondary-color)';
    } else if (type === 'error') {
        modalContent.style.borderColor = 'var(--error-color)';
        modalMessage.style.color = 'var(--error-color)';
    } else {
        modalContent.style.borderColor = 'var(--primary-color)';
        modalMessage.style.color = 'var(--primary-color)';
    }

    modal.style.display = 'block';
};

const hideMessage = () => {
    document.getElementById('message-modal').style.display = 'none';
};

// Global function to manage page visibility and titles
const showPage = (pageId) => {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
        document.getElementById('page-title').textContent = activePage.getAttribute('data-title');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Check if the sidebar menu is open and close it
    document.getElementById('sidebar-menu').classList.remove('active');
};

// --- Initial Setup and Theme Toggle ---

document.addEventListener('DOMContentLoaded', () => {
    showPage('welcome-page'); // Start at the welcome page
    setupBirthdateDropdowns();
    setupWishesSelect();
    setupThemeToggle();
    document.getElementById('menu-toggle').addEventListener('click', () => {
        document.getElementById('sidebar-menu').classList.toggle('active');
    });
});

const setupThemeToggle = () => {
    const toggleButton = document.getElementById('theme-toggle');
    const body = document.getElementById('body');
    const currentTheme = localStorage.getItem('theme') || 'day-mode';

    if (currentTheme === 'dark-mode') {
        body.classList.add('dark-mode');
        toggleButton.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        body.classList.remove('dark-mode');
        toggleButton.innerHTML = '<i class="fas fa-moon"></i>';
    }

    toggleButton.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'day-mode');
            toggleButton.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            toggleButton.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
};

// --- Welcome/Login Page Logic ---

const users = JSON.parse(localStorage.getItem('registeredUsers')) || {};

const handleLogin = () => {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (users[email] && users[email].password === password) {
        showMessage('تم تسجيل الدخول بنجاح! <i class="fas fa-check-circle"></i>', 'success');
        // Simulate a successful login and move to the next logical step
        showPage('get-code-page');
    } else {
        showMessage('خطأ في البريد الإلكتروني أو كلمة السر. يرجى المحاولة مرة أخرى.', 'error');
    }
};

let tempUserEmail = '';
let tempVerificationCode = '';

const createAccount = () => {
    const email = document.getElementById('new-email').value;
    const password = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (!email || !password || !confirmPassword) {
        showMessage('يرجى ملء جميع الحقول.', 'error');
        return;
    }
    if (password !== confirmPassword) {
        showMessage('كلمة السر وتأكيدها غير متطابقين.', 'error');
        return;
    }
    if (users[email]) {
        showMessage('هذا البريد الإلكتروني مسجل مسبقاً.', 'error');
        return;
    }

    tempUserEmail = email;
    tempVerificationCode = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code

    document.getElementById('temp-verification-code').textContent = tempVerificationCode;
    document.getElementById('create-form').style.display = 'none';
    document.getElementById('verification-form').style.display = 'block';

    showMessage('تم إرسال رمز التوثيق إلى بريدك الإلكتروني (لغرض المحاكاة، الرمز معروض أعلى نموذج التوثيق).', 'success');
};

const verifyAccount = () => {
    const enteredCode = document.getElementById('verification-code').value;

    if (enteredCode === tempVerificationCode) {
        users[tempUserEmail] = { password: document.getElementById('new-password').value, verified: true };
        localStorage.setItem('registeredUsers', JSON.stringify(users));

        showMessage('تم توثيق الحساب بنجاح! <i class="fas fa-check-circle"></i> يمكنك الآن تسجيل الدخول.', 'success');

        // Reset and go back to login
        document.getElementById('verification-form').style.display = 'none';
        document.getElementById('create-form').style.display = 'block';
        document.getElementById('login-email').value = tempUserEmail;
        document.getElementById('login-password').value = '';
        showPage('welcome-page');
    } else {
        showMessage('رمز التوثيق غير صحيح.', 'error');
    }
};

// --- Page 1: Get Admission Code Logic ---

const searchStudent = () => {
    const examNum = document.getElementById('exam-num-search').value.trim();
    currentStudent = studentData.find(s => s.id.toString().includes(examNum));

    document.getElementById('student-card').style.display = 'none';
    document.getElementById('detailed-info-section').style.display = 'none';
    document.getElementById('admission-code-display').style.display = 'none';
    document.getElementById('code-note').style.display = 'none';
    document.getElementById('get-code-next-btn').style.display = 'none';

    if (currentStudent) {
        document.getElementById('student-info-match').style.display = 'block';
        // Clear previous input values for matching
        document.getElementById('full-name-match').value = '';
        document.getElementById('father-name-match').value = '';
        document.getElementById('mother-name-match').value = '';

        showMessage('تم العثور على طالب. يرجى مطابقة المعلومات.', 'info');
    } else {
        document.getElementById('student-info-match').style.display = 'none';
        showMessage('لم يتم العثور على طالب بهذا الرقم الامتحاني أو جزء منه.', 'error');
    }
};

const matchStudentInfo = () => {
    if (!currentStudent) {
        showMessage('يرجى البحث عن الطالب أولاً.', 'error');
        return;
    }

    const fullName = document.getElementById('full-name-match').value.trim();
    const fatherName = document.getElementById('father-name-match').value.trim();
    const motherName = document.getElementById('mother-name-match').value.trim();
    
    // Simple matching logic (could be more robust in a real system)
    const matches = (fullName === currentStudent.name && fatherName === currentStudent.father && motherName === currentStudent.mother);

    if (matches) {
        // Show student preview card
        document.getElementById('preview-name').textContent = currentStudent.name.split(' ').slice(0, 3).join(' '); // Name and surname without father
        document.getElementById('preview-exam-num').textContent = currentStudent.id;
        document.getElementById('student-card').style.display = 'block';
        document.getElementById('student-info-match').style.display = 'none';
        
        showMessage('تمت مطابقة المعلومات بنجاح! انقر على البطاقة لعرض البيانات التفصيلية.', 'success');
    } else {
        showMessage('المعلومات المدخلة غير مطابقة لسجل الطالب.', 'error');
    }
};

const showDetailedInfo = () => {
    if (!currentStudent) return;

    const detailsDiv = document.getElementById('student-details-card');
    detailsDiv.innerHTML = `
        <div class="custom-card"><label><i class="fas fa-user icon-prep"></i> الاسم:</label> ${currentStudent.name.split(' ').slice(0, 2).join(' ')}</div>
        <div class="custom-card"><label><i class="fas fa-user-tag icon-prep"></i> الكنية:</label> ${currentStudent.name.split(' ').pop()}</div>
        <div class="custom-card"><label><i class="fas fa-user-shield icon-prep"></i> اسم الأب:</label> ${currentStudent.father}</div>
        <div class="custom-card"><label><i class="fas fa-user-tag icon-prep"></i> اسم الأم:</label> ${currentStudent.mother}</div>
        <div class="custom-card"><label><i class="fas fa-university icon-prep"></i> الجامعة:</label> ${currentStudent.university}</div>
        <div class="custom-card"><label><i class="fas fa-venus-mars icon-prep"></i> الجنس:</label> ${currentStudent.gender}</div>
        <div class="custom-card"><label><i class="fas fa-id-card icon-prep"></i> الرقم الوطني:</label> ${currentStudent.nationalId}</div>
        <div class="custom-card"><label><i class="fas fa-globe icon-prep"></i> الجنسية:</label> ${currentStudent.nationality}</div>
        <div class="custom-card"><label><i class="fas fa-graduation-cap icon-prep"></i> الرقم الجامعي:</label> ${currentStudent.academicId}</div>
    `;

    document.getElementById('detailed-info-section').style.display = 'block';
    document.getElementById('student-card').style.pointerEvents = 'none'; // Disable click after opening
};

const setupBirthdateDropdowns = () => {
    const daySelect = document.getElementById('day-of-birth');
    const monthSelect = document.getElementById('month-of-birth');
    const yearSelect = document.getElementById('year-of-birth');
    
    // Days (1-31)
    for (let i = 1; i <= 31; i++) {
        daySelect.innerHTML += `<option value="${i}">${i}</option>`;
    }
    
    // Months (1-12)
    const monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    for (let i = 0; i < 12; i++) {
        monthSelect.innerHTML += `<option value="${i + 1}">${monthNames[i]}</option>`;
    }
    
    // Years (2000-2010)
    for (let i = 2000; i <= 2010; i++) {
        yearSelect.innerHTML += `<option value="${i}">${i}</option>`;
    }
};

const generateAdmissionCode = () => {
    if (!currentStudent || !document.getElementById('mobile-num').value.trim() || !document.getElementById('address').value.trim()) {
        showMessage('يرجى التأكد من مطابقة المعلومات وإدخال جميع البيانات الشخصية المطلوبة (الجوال، العنوان، تاريخ الميلاد).', 'error');
        return;
    }

    // Check if code is already stored
    let code = localStorage.getItem(`admissionCode_${currentStudent.id}`);
    if (!code) {
        code = Math.random().toString().slice(2, 12); // 10-digit random code
        localStorage.setItem(`admissionCode_${currentStudent.id}`, code);
    }
    
    // Save personal data
    localStorage.setItem(`personalData_${currentStudent.id}`, JSON.stringify({
        mobile: document.getElementById('mobile-num').value.trim(),
        phone: document.getElementById('phone-num').value.trim(),
        address: document.getElementById('address').value.trim(),
        dob: `${document.getElementById('year-of-birth').value}-${document.getElementById('month-of-birth').value}-${document.getElementById('day-of-birth').value}`
    }));

    document.getElementById('admission-code-value').textContent = code;
    document.getElementById('admission-code-display').style.display = 'block';
    document.getElementById('code-note').style.display = 'block';
    document.getElementById('get-code-next-btn').style.display = 'block';

    showMessage('تم توليد رمز التقدم للمفاضلة بنجاح! <i class="fas fa-key"></i>', 'success');
};

const copyAdmissionCode = () => {
    const code = document.getElementById('admission-code-value').textContent;
    navigator.clipboard.writeText(code).then(() => {
        showMessage('تم نسخ رمز التقدم.', 'info');
    }).catch(err => {
        showMessage('فشل في نسخ الرمز.', 'error');
        console.error('Could not copy text: ', err);
    });
};


// --- Page 2: Student Information Logic ---

const getStudentByAdmissionCode = (code, examId) => {
    const student = studentData.find(s => s.id.toString() === examId);
    if (student && localStorage.getItem(`admissionCode_${student.id}`) === code) {
        return student;
    }
    return null;
};

const calculateAverages = (student) => {
    const grades = student.grades;
    const term1Grades = [grades.physics, grades.chemistry, grades.english1, grades.biology, grades.history];
    const term2Grades = [grades.genetics, grades.statistics, grades.english2, grades.anatomy, grades.physiology];
    
    // Average calculation (assuming max 100 per subject, 5 subjects per term)
    const term1Avg = (term1Grades.reduce((a, b) => a + b, 0) / 5).toFixed(4);
    const term2Avg = (term2Grades.reduce((a, b) => a + b, 0) / 5).toFixed(4);
    
    // Secondary Certificate Average (2400 max)
    const secAvgPercent = ((student.secAvg2400 / 2400) * 100).toFixed(4);
    
    // Final Sorting Average (30% Term1 + 30% Term2 + 40% SecAvg)
    const sortingAvg = (
        (parseFloat(term1Avg) * 0.30) + 
        (parseFloat(term2Avg) * 0.30) + 
        (parseFloat(secAvgPercent) * 0.40)
    ).toFixed(4);

    return { term1Avg, term2Avg, secAvgPercent, sortingAvg };
};

const loginToStudentInfo = () => {
    const code = document.getElementById('info-login-code').value.trim();
    const examId = document.getElementById('info-login-exam').value.trim();
    const student = getStudentByAdmissionCode(code, examId);

    if (student) {
        currentStudent = student; // Update global student
        document.getElementById('student-info-login').style.display = 'none';
        document.getElementById('student-data-display').style.display = 'block';
        document.getElementById('student-info-next-btn').style.display = 'block';
        
        displayStudentGrades(student);
        displayStudentAverages(student);
        
        showMessage('تم تسجيل الدخول بنجاح! يمكنك الآن مراجعة بياناتك.', 'success');
    } else {
        showMessage('رمز التقدم أو الرقم الامتحاني غير صحيح.', 'error');
    }
};

const displayStudentGrades = (student) => {
    const gradesTableBody = document.querySelector('#grades-table tbody');
    gradesTableBody.innerHTML = ''; // Clear previous data
    
    const allSubjects = {
        'الفيزياء': student.grades.physics,
        'الكيمياء': student.grades.chemistry,
        'اللغة الإنكليزيّة 1': student.grades.english1,
        'بيولوجيا الخلية': student.grades.biology,
        'تاريخ العلوم الطبية': student.grades.history,
        'الوراثة الطبية': student.grades.genetics,
        'الإحصاء': student.grades.statistics,
        'اللغة الإنكليزيّة 2': student.grades.english2,
        'التشريح العام': student.grades.anatomy,
        'الفيزيولوجيا الطبية': student.grades.physiology
    };
    
    document.getElementById('full-name-display').textContent = `${student.name} ${student.father}`;
    document.getElementById('mother-name-info-display').textContent = `والدته ${student.mother}`;

    for (const [subject, grade] of Object.entries(allSubjects)) {
        const status = grade >= 60 ? 'ناجح' : 'راسب';
        const statusClass = grade >= 60 ? 'success-status' : 'fail-status';
        
        const row = gradesTableBody.insertRow();
        row.innerHTML = `
            <td>${subject}</td>
            <td>${grade}</td>
            <td>${gradeToText(grade)}</td>
            <td class="${statusClass}">${status}</td>
        `;
    }
};

const displayStudentAverages = (student) => {
    const { term1Avg, term2Avg, secAvgPercent, sortingAvg } = calculateAverages(student);

    document.getElementById('sec-avg-2400').textContent = student.secAvg2400;
    document.getElementById('sec-avg-percent').textContent = secAvgPercent;
    
    document.getElementById('first-term-avg').textContent = term1Avg;
    document.getElementById('second-term-avg').textContent = term2Avg;
    document.getElementById('sorting-avg').textContent = sortingAvg;
    
    // Store averages for later use (e.g., printing card)
    localStorage.setItem(`averages_${student.id}`, JSON.stringify({ term1Avg, term2Avg, secAvgPercent, sortingAvg }));
};


// --- Page 3: Payment Logic ---

const checkPaymentStatus = () => {
    const code = document.getElementById('payment-code-input').value.trim();
    const student = studentData.find(s => localStorage.getItem(`admissionCode_${s.id}`) === code);

    document.getElementById('payment-info-display').style.display = 'none';
    document.getElementById('payment-next-btn').style.display = 'none';

    if (student) {
        currentStudent = student;
        document.getElementById('payment-student-name').textContent = `${student.name} ${student.father}`;
        document.getElementById('payment-exam-num').textContent = student.id;

        // Generate or retrieve Payment Code
        let paymentCode = localStorage.getItem(`paymentCode_${student.id}`);
        if (!paymentCode) {
            paymentCode = Math.random().toString().slice(2, 12); // 10-digit random code
            localStorage.setItem(`paymentCode_${student.id}`, paymentCode);
        }
        document.getElementById('payment-code-value').textContent = paymentCode;
        
        document.getElementById('payment-info-display').style.display = 'block';
        
        showMessage('تم العثور على معلومات الدفع. يرجى تأكيد العملية.', 'info');
    } else {
        showMessage('رمز التقدم غير صحيح.', 'error');
    }
};

const confirmPayment = () => {
    if (!currentStudent) {
        showMessage('يرجى الاستعلام عن رمز التقدم أولاً.', 'error');
        return;
    }
    
    // Mark as paid in localStorage
    localStorage.setItem(`paymentStatus_${currentStudent.id}`, 'paid');
    document.getElementById('payment-next-btn').style.display = 'block';
    
    showMessage('تم تأكيد عملية الدفع بنجاح! <i class="fas fa-check-circle"></i>', 'success');
};


// --- Page 4: Wishes Entry Logic ---

const setupWishesSelect = () => {
    const select = document.getElementById('wish-select');
    wishesList.forEach(wish => {
        const option = document.createElement('option');
        option.value = wish.code;
        option.textContent = `${wish.name} - ${wish.city}`;
        select.appendChild(option);
    });
};

const loginToWishes = () => {
    const code = document.getElementById('wishes-login-code').value.trim();
    const student = studentData.find(s => localStorage.getItem(`admissionCode_${s.id}`) === code);
    const paymentStatus = localStorage.getItem(`paymentStatus_${student?.id}`);

    document.getElementById('wishes-entry-display').style.display = 'none';
    document.getElementById('wishes-next-btn').style.display = 'none';

    if (!student) {
        showMessage('رمز التقدم غير صحيح.', 'error');
        return;
    }
    
    if (paymentStatus !== 'paid') {
        showMessage('يجب دفع رسوم المفاضلة أولاً.', 'error');
        return;
    }

    currentStudent = student;
    document.getElementById('wishes-login').style.display = 'none';
    document.getElementById('wishes-entry-display').style.display = 'block';
    document.getElementById('wishes-full-name').textContent = `${student.name} ${student.father}`;
    document.getElementById('wishes-mother-name').textContent = `والدته ${student.mother}`;

    // Load or initialize selected wishes
    loadSelectedWishes(student.id);
    updateWishesDropdown();
    
    showMessage('تم تسجيل الدخول بنجاح. يمكنك الآن إدخال رغباتك.', 'success');
};

const loadSelectedWishes = (studentId) => {
    const storedWishes = JSON.parse(localStorage.getItem(`selectedWishes_${studentId}`)) || [];
    renderSelectedWishes(storedWishes);
};

const saveSelectedWishes = (studentId, wishes) => {
    localStorage.setItem(`selectedWishes_${studentId}`, JSON.stringify(wishes));
};

const getSelectedWishes = (studentId) => {
    return JSON.parse(localStorage.getItem(`selectedWishes_${studentId}`)) || [];
};

const updateWishesDropdown = () => {
    const select = document.getElementById('wish-select');
    const selectedWishes = getSelectedWishes(currentStudent.id).map(w => w.code);
    
    for (const option of select.options) {
        if (option.value) {
            const wishCode = parseInt(option.value);
            // Option should be disabled/hidden if already selected or value is empty
            option.style.display = selectedWishes.includes(wishCode) ? 'none' : 'block';
        }
    }
    // Reset to prompt after update
    select.value = '';
};

const addWish = () => {
    if (!currentStudent) return;

    const select = document.getElementById('wish-select');
    const wishCode = parseInt(select.value);

    if (!wishCode) {
        showMessage('يرجى اختيار رغبة.', 'error');
        return;
    }

    let selectedWishes = getSelectedWishes(currentStudent.id);
    const maxWishes = 25;

    if (selectedWishes.length >= maxWishes) {
        showMessage(`لا يمكن اختيار أكثر من ${maxWishes} رغبة.`, 'error');
        return;
    }

    const wishToAdd = wishesList.find(w => w.code === wishCode);

    if (wishToAdd && !selectedWishes.some(w => w.code === wishCode)) {
        selectedWishes.push(wishToAdd);
        saveSelectedWishes(currentStudent.id, selectedWishes);
        renderSelectedWishes(selectedWishes);
        updateWishesDropdown();
        showMessage('تم إضافة الرغبة بنجاح.', 'success');
    } else if (selectedWishes.some(w => w.code === wishCode)) {
        showMessage('لا يمكن اختيار الرغبة مرتين.', 'error');
    }
};

const removeWish = (wishCode) => {
    if (!currentStudent) return;

    let selectedWishes = getSelectedWishes(currentStudent.id);
    selectedWishes = selectedWishes.filter(w => w.code !== wishCode);

    saveSelectedWishes(currentStudent.id, selectedWishes);
    renderSelectedWishes(selectedWishes);
    updateWishesDropdown();
    showMessage('تم حذف الرغبة.', 'info');
};

const renderSelectedWishes = (wishes) => {
    const tableBody = document.querySelector('#selected-wishes-table tbody');
    tableBody.innerHTML = '';
    
    wishes.forEach((wish, index) => {
        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${wish.name}</td>
            <td>${wish.city}</td>
            <td><button class="btn btn-danger btn-sm" onclick="removeWish(${wish.code})"><i class="fas fa-trash-alt"></i> حذف رغبة</button></td>
        `;
    });
};

const confirmWishesSubmission = () => {
    if (!currentStudent) return;

    const selectedWishes = getSelectedWishes(currentStudent.id);
    const minWishes = 5;

    if (selectedWishes.length < minWishes) {
        showMessage(`يجب اختيار ما لا يقل عن ${minWishes} رغبات.`, 'error');
        return;
    }
    
    // Warning Message
    const isConfirmed = confirm('تحذير: إن ضغطت على زر تأكيد الرغبات فلن يمكنك تعديل هذه الرغبات أبداً. هل أنت متأكد؟');

    if (isConfirmed) {
        localStorage.setItem(`wishesSubmitted_${currentStudent.id}`, 'true');
        document.getElementById('wishes-next-btn').style.display = 'block';
        showMessage('تم تأكيد الرغبات بنجاح! <i class="fas fa-check-circle"></i>', 'success');
        showPage('card-page');
    }
};

// --- Card Generation Logic (Page 5 & 6 Print Functions) ---

const getStudentDetailsForCard = (studentId) => {
    const student = studentData.find(s => s.id === studentId);
    const personalData = JSON.parse(localStorage.getItem(`personalData_${studentId}`));
    const averages = JSON.parse(localStorage.getItem(`averages_${studentId}`));
    const selectedWishes = getSelectedWishes(studentId);
    const admissionCode = localStorage.getItem(`admissionCode_${studentId}`);
    const paymentCode = localStorage.getItem(`paymentCode_${studentId}`);
    
    if (!student || !personalData || !averages || !admissionCode || !paymentCode) {
        showMessage('بيانات الطالب غير كاملة. يرجى إكمال المراحل السابقة.', 'error');
        return null;
    }
    
    // Check if Rasib (failing grade < 60)
    const grades = student.grades;
    const allGrades = Object.values(grades);
    const failedSubjectsCount = allGrades.filter(g => g < 60).length;
    
    const status = failedSubjectsCount < 4 ? 'ناجح و منقول' : 'راسب';
    const statusText = `<span style="font-weight:bold; color: ${failedSubjectsCount < 4 ? 'black' : 'black'};">${status}</span>`;

    return { student, personalData, averages, selectedWishes, admissionCode, paymentCode, statusText, failedSubjectsCount };
};

// Function to generate and open the student card
const printStudentCard = () => {
    if (!currentStudent) {
        showMessage('يرجى تسجيل الدخول برمز التقدم أولاً.', 'error');
        return;
    }
    
    const cardData = getStudentDetailsForCard(currentStudent.id);
    if (!cardData) return;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(generateStudentCardHTML(cardData));
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
};

const generateStudentCardHTML = ({ student, personalData, averages, selectedWishes, admissionCode, paymentCode, statusText }) => {
    const now = new Date();
    const printDate = now.toLocaleDateString('ar-SY', { year: 'numeric', month: 'long', day: 'numeric' });
    const printTime = now.toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    const grades = student.grades;
    const allSubjects = {
        'الفيزياء': grades.physics, 'الكيمياء': grades.chemistry,
        'اللغة الإنكليزيّة 1': grades.english1, 'بيولوجيا الخلية': grades.biology,
        'تاريخ العلوم الطبية': grades.history, 'الوراثة الطبية': grades.genetics,
        'الإحصاء': grades.statistics, 'اللغة الإنكليزيّة 2': grades.english2,
        'التشريح العام': grades.anatomy, 'الفيزيولوجيا الطبية': grades.physiology
    };
    
    let gradesTableRows = '';
    const subjectNames = Object.keys(allSubjects);
    for (let i = 0; i < subjectNames.length; i += 2) {
        const sub1 = subjectNames[i];
        const grade1 = allSubjects[sub1];
        const sub2 = subjectNames[i + 1];
        const grade2 = sub2 ? allSubjects[sub2] : null;

        gradesTableRows += `
            <tr>
                <td>${sub1}</td>
                <td>${grade1}</td>
                <td>${gradeToText(grade1)}</td>
                ${sub2 ? `<td>${sub2}</td><td>${grade2}</td><td>${gradeToText(grade2)}</td>` : '<td colspan="3"></td>'}
            </tr>
        `;
    }
    
    const secAvgRow = `
        <tr>
            <td colspan="3" style="text-align: center;">معدل الثانوية العامة: ${student.secAvg2400} (مئوي: ${averages.secAvgPercent})</td>
            <td colspan="3" style="text-align: center;">معدل الفرز: ${averages.sortingAvg}</td>
        </tr>
    `;

    let wishesTableRows = '';
    selectedWishes.forEach((wish, index) => {
        wishesTableRows += `
            <tr>
                <td>${index + 1}</td>
                <td>${wish.code}</td>
                <td>${wish.name}</td>
                <td>${wish.city}</td>
            </tr>
        `;
    });
    
    let wishesNote = '';
    if (selectedWishes.length < 10) {
        wishesNote = `
            <tr><td colspan="4" style="text-align: center; font-weight: bold; padding: 10px;">
                عدد الرغبات التي اخترتها في المفاضلة العامة لا يخولك للتقدم بطلب تسوية في حال رفضت جميع رغباتك.
            </td></tr>
        `;
    }

    return `
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <title>بطاقة مفاضلة الفرز</title>
            <link rel="stylesheet" href="style.css"> </head>
        <body>
            <div class="print-area">
                <div class="print-header" style="text-align: center;">
                    <h1>وزارة التعليم العالي و البحث العلمي</h1>
                    <h2>مفاضلة فرز السنة التحضيرية للعام 2025-2026</h2>
                    <h3 style="margin-top: 10px; border-bottom: none;">حالة الطالب: ${statusText}</h3>
                </div>
                
                <p style="text-align: center; font-weight: bold;">رقم الطلب: ${admissionCode}${paymentCode}</p>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">معلومات الطالب</h4>
                <table class="print-table">
                    <tr>
                        <th>الرقم الامتحاني</th><td>${student.id}</td>
                        <th>الاسم الثلاثي</th><td>${student.name} ${student.father}</td>
                    </tr>
                    <tr>
                        <th>اسم الأم</th><td>${student.mother}</td>
                        <th>الجامعة</th><td>${student.university}</td>
                    </tr>
                    <tr>
                        <th>الجنسية</th><td>${student.nationality}</td>
                        <th>الرقم الوطني</th><td>${student.nationalId}</td>
                    </tr>
                    <tr>
                        <th>رقم الهاتف</th><td>${personalData.phone}</td>
                        <th>رقم الجوال</th><td>${personalData.mobile}</td>
                    </tr>
                    <tr>
                        <th>تاريخ الميلاد</th><td>${personalData.dob}</td>
                        <th>العنوان</th><td>${personalData.address}</td>
                    </tr>
                </table>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">درجات الطالب والمعدلات</h4>
                <table class="print-table">
                    <thead>
                        <tr>
                            <th>المادة</th><th>الدرجة</th><th>كتابةً</th>
                            <th>المادة</th><th>الدرجة</th><th>كتابةً</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${gradesTableRows}
                        ${secAvgRow}
                    </tbody>
                </table>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">الرغبات المدخلة</h4>
                <table class="print-table">
                    <thead>
                        <tr>
                            <th>تسلسل الرغبة</th><th>رمز الرغبة</th><th>اسم الرغبة</th><th>المدينة</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${wishesTableRows}
                        ${wishesNote}
                    </tbody>
                </table>
                
                <div class="separator-line"></div>
                
                <p style="font-size: 0.9rem; text-align: left; margin-top: 15px;">
                    رقم البطاقة: ${Math.floor(100000 + Math.random() * 900000)} | تاريخ الطباعة: ${printDate} - ${printTime}
                </p>
                
                <div class="stamp">
                    ختم عام
                </div>
            </div>
        </body>
        </html>
    `;
};


// Function to handle Staff Login and show Staff Card
const showStaffLogin = () => {
    document.getElementById('staff-login-section').style.display = 'block';
};

const loginStaff = () => {
    const serialNum = document.getElementById('staff-serial-num').value.trim();
    const nationalNum = document.getElementById('staff-national-num').value.trim();

    // Fixed Credentials
    const correctSerial = '11791';
    const correctNational = '0408002001';

    if (serialNum === correctSerial && nationalNum === correctNational) {
        if (!currentStudent) {
             showMessage('يرجى تسجيل الدخول برمز التقدم أولاً في صفحة رمز التقدم.', 'error');
             return;
        }
        
        const cardData = getStudentDetailsForCard(currentStudent.id);
        if (!cardData) return;
        
        const printWindow = window.open('', '_blank');
        printWindow.document.write(generateStaffCardHTML(cardData));
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        
        showMessage('تم تسجيل دخول موظف الشؤون وعرض بطاقة الشؤون الطلابية للطباعة.', 'success');
    } else {
        showMessage('بيانات تسجيل الدخول للموظف غير صحيحة.', 'error');
    }
};

const getPracticalGradesHTML = (studentId) => {
    const studentPractical = practicalGradesData.filter(p => p.studentId === studentId);
    let rows = '';
    
    studentPractical.forEach(p => {
        const total = p.activities + p.quiz + p.exam;
        rows += `
            <tr>
                <td>${p.subject}</td>
                <td>${p.activities}</td>
                <td>${p.quiz}</td>
                <td>${p.exam}</td>
                <td>${total}</td>
                <td>${gradeToText(total)}</td>
            </tr>
        `;
    });
    
    return `
        <table class="print-table">
            <thead>
                <tr>
                    <th>اسم المادة</th>
                    <th>درجة الأعمال</th>
                    <th>المذاكرة</th>
                    <th>الامتحان</th>
                    <th>المجموع (رقماً)</th>
                    <th>المجموع (كتابةً)</th>
                </tr>
            </thead>
            <tbody>${rows}</tbody>
        </table>
    `;
};

const generateStaffCardHTML = ({ student, personalData, averages, selectedWishes, admissionCode, paymentCode, statusText }) => {
    const now = new Date();
    const printDate = now.toLocaleDateString('ar-SY', { year: 'numeric', month: 'long', day: 'numeric' });
    const printTime = now.toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    const grades = student.grades;
    const allSubjects = {
        'الفيزياء': grades.physics, 'الكيمياء': grades.chemistry,
        'اللغة الإنكليزيّة 1': grades.english1, 'بيولوجيا الخلية': grades.biology,
        'تاريخ العلوم الطبية': grades.history, 'الوراثة الطبية': grades.genetics,
        'الإحصاء': grades.statistics, 'اللغة الإنكليزيّة 2': grades.english2,
        'التشريح العام': grades.anatomy, 'الفيزيولوجيا الطبية': grades.physiology
    };
    
    let gradesTableRows = '';
    const subjectNames = Object.keys(allSubjects);
    for (let i = 0; i < subjectNames.length; i += 2) {
        const sub1 = subjectNames[i];
        const grade1 = allSubjects[sub1];
        const sub2 = subjectNames[i + 1];
        const grade2 = sub2 ? allSubjects[sub2] : null;

        gradesTableRows += `
            <tr>
                <td>${sub1}</td>
                <td>${grade1}</td>
                <td>${gradeToText(grade1)}</td>
                ${sub2 ? `<td>${sub2}</td><td>${grade2}</td><td>${gradeToText(grade2)}</td>` : '<td colspan="3"></td>'}
            </tr>
        `;
    }
    
    const secAvgRow = `
        <tr>
            <td colspan="3" style="text-align: center;">معدل الثانوية العامة: ${student.secAvg2400} (مئوي: ${averages.secAvgPercent})</td>
            <td colspan="3" style="text-align: center;">معدل الفرز: ${averages.sortingAvg}</td>
        </tr>
    `;

    let wishesTableRows = '';
    selectedWishes.forEach((wish, index) => {
        wishesTableRows += `
            <tr>
                <td>${index + 1}</td>
                <td>${wish.code}</td>
                <td>${wish.name}</td>
                <td>${wish.city}</td>
            </tr>
        `;
    });
    
    let wishesNote = '';
    if (selectedWishes.length < 10) {
        wishesNote = `
            <tr><td colspan="4" style="text-align: center; font-weight: bold; padding: 10px;">
                عدد الرغبات التي اخترتها في المفاضلة العامة لا يخولك للتقدم بطلب تسوية في حال رفضت جميع رغباتك.
            </td></tr>
        `;
    }
    
    const practicalGradesHTML = getPracticalGradesHTML(student.id);
    const requestSerial = 9876000 + student.id % 1000; // Starting from 9876000

    return `
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <title>بطاقة شؤون الطلبة</title>
            <link rel="stylesheet" href="style.css"> 
            </head>
        <body>
            <div class="print-area">
                <div class="print-header" style="text-align: center;">
                    <h1 style="font-size: 1.5rem;">وزارة التعليم العالي و البحث العلمي – شؤون الطلبة</h1>
                    <h2 style="font-size: 1.2rem;">مديرية الإمتحانات – السنة التحضيرية</h2>
                    <h2 style="font-size: 1.2rem;">جامعة حمص</h2>
                    <h3 style="margin-top: 10px; border-bottom: none;">بطاقة مفاضلة فرز السنة التحضيرية للعام 2025-2026</h3>
                </div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px; text-align: center;">حالة الطالب: ${statusText}</h4>
                
                <p style="text-align: right; font-weight: bold;">رقم الطلب: ${admissionCode}${paymentCode}</p>
                <p style="text-align: right; font-weight: bold;">الرقم التسلسلي: ${requestSerial}</p>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">معلومات الطالب</h4>
                <table class="print-table">
                    <tr>
                        <th>الرقم الامتحاني</th><td>${student.id}</td>
                        <th>الاسم الثلاثي</th><td>${student.name} ${student.father}</td>
                    </tr>
                    <tr>
                        <th>اسم الأم</th><td>${student.mother}</td>
                        <th>الجنسية</th><td>${student.nationality}</td>
                    </tr>
                    <tr>
                        <th>الرقم الوطني</th><td>${student.nationalId}</td>
                        <th>رقم الهاتف</th><td>${personalData.phone}</td>
                    </tr>
                    <tr>
                        <th>رقم الجوال</th><td>${personalData.mobile}</td>
                        <th>تاريخ الميلاد</th><td>${personalData.dob}</td>
                    </tr>
                    <tr>
                        <th>العنوان</th><td colspan="3">${personalData.address}</td>
                    </tr>
                </table>
                
                <div class="separator-line"></div>
                
                <p style="font-size: 1rem; line-height: 1.6;">
                    تقدم الطالب **${student.name} ${student.father}** والدته **${student.mother}** ذو الرقم الجامعي **${student.academicId}** إلى مفاضلة فرز السنة التحضيرية للعام 2025-2026 لدراسة البطاقة و اظهار نتائجها في اقرب وقت ممكن.
                </p>
                <p style="font-size: 1rem;">**نوع القبول في السنة التحضيرية:** عام | **الفئة التي كان بها الطالب:** الفئة السادسة عشر (16)</p>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">درجات العملي الخاصة بالطالب</h4>
                ${practicalGradesHTML}
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">درجات الطالب والمعدلات</h4>
                <table class="print-table">
                    <thead>
                        <tr>
                            <th>المادة</th><th>الدرجة</th><th>كتابةً</th>
                            <th>المادة</th><th>الدرجة</th><th>كتابةً</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${gradesTableRows}
                        ${secAvgRow}
                    </tbody>
                </table>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">الرغبات المدخلة</h4>
                <table class="print-table">
                    <thead>
                        <tr>
                            <th>تسلسل الرغبة</th><th>رمز الرغبة</th><th>اسم الرغبة</th><th>المدينة</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${wishesTableRows}
                        ${wishesNote}
                    </tbody>
                </table>
                
                <div class="separator-line"></div>
                
                <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                    <p>رقم الأرشيف: ${Math.floor(100 + Math.random() * 900)}</p>
                    <p>رقم البطاقة: ${Math.floor(100000 + Math.random() * 900000)} | تاريخ الطباعة: ${printDate} - ${printTime}</p>
                </div>
                
                <div class="stamp">
                    ختم عام
                </div>
                
                <div class="signature-section">
                    <div style="text-align: center;">مدير شؤون الطلاب<br><strong>محمود علي أحمد</strong></div>
                    <div style="text-align: center;">مدير الإمتحانات<br><strong>رياض جميل ابراهيم</strong></div>
                    <div style="text-align: center;">مدير القبول في الكليات الطبية<br><strong>هند عبدالله حبيب</strong></div>
                </div>
                
                <div style="text-align: center; margin-top: 20px;">
                    <span class="barcode-placeholder">*${admissionCode}${paymentCode}*</span>
                    <span class="barcode-text">رمز الطلب (CCode39)</span>
                </div>
            </div>
        </body>
        </html>
    `;
};


// --- Page 6: Results Logic ---

const loginToResults = () => {
    const code = document.getElementById('results-login-code').value.trim();
    const examId = document.getElementById('results-login-exam').value.trim();
    const student = getStudentByAdmissionCode(code, examId);
    const wishesSubmitted = localStorage.getItem(`wishesSubmitted_${student?.id}`) === 'true';

    document.getElementById('results-display-area').style.display = 'none';
    document.getElementById('print-final-file-btn').style.display = 'none';
    document.getElementById('check-results-btn').setAttribute('data-click-count', '0');

    if (!student || !wishesSubmitted) {
        showMessage('رمز التقدم أو الرقم الامتحاني غير صحيح، أو لم يتم تأكيد الرغبات.', 'error');
        return;
    }

    currentStudent = student;
    document.getElementById('results-login').style.display = 'none';
    document.getElementById('results-display-area').style.display = 'block';
    
    // Initial display: Not released yet
    document.getElementById('result-status-container').innerHTML = `
        <div style="background-color: #f0f0f0; border: 2px solid #555; padding: 20px; text-align: center; border-radius: 8px;">
            <i class="fas fa-hourglass-half" style="font-size: 2rem; color: #555;"></i>
            <p style="font-size: 1.2rem; font-weight: bold; color: #555;">يرجى النقر على "تحقق من النتائج" لمعرفة حالة النشر.</p>
        </div>
    `;

    showMessage('تم تسجيل الدخول. يرجى التحقق من النتائج.', 'success');
};

const checkFinalResult = () => {
    if (!currentStudent) return;

    const btn = document.getElementById('check-results-btn');
    let count = parseInt(btn.getAttribute('data-click-count'));

    if (count < 3) {
        // Clicks 1, 2, 3: "لم تصدر النتائج بعد"
        count++;
        btn.setAttribute('data-click-count', count.toString());
        document.getElementById('result-status-container').innerHTML = `
            <div style="background-color: #e0e0e0; border: 2px solid #999; padding: 20px; text-align: center; border-radius: 8px;">
                <i class="fas fa-clock" style="font-size: 2rem; color: #999;"></i>
                <p style="font-size: 1.5rem; font-weight: bold; color: #999;">لم تصدر النتائج بعد</p>
            </div>
        `;
        showMessage('لم تصدر النتائج بعد.', 'info');
    } else {
        // Click 4 (or more): Release results
        count++;
        btn.setAttribute('data-click-count', count.toString());
        btn.style.display = 'none';
        
        displayFinalAcceptance(currentStudent);
        document.getElementById('print-final-file-btn').style.display = 'block';
        showMessage('تم إصدار النتائج النهائية! <i class="fas fa-bullhorn"></i>', 'success');
    }
};

const displayFinalAcceptance = (student) => {
    const averages = JSON.parse(localStorage.getItem(`averages_${student.id}`));
    const sortingAvg = parseFloat(averages.sortingAvg);
    const selectedWishes = getSelectedWishes(student.id);
    let acceptedWish = null;

    // Check acceptance based on sortingAvg and wish acceptanceAvg
    for (const wish of selectedWishes) {
        if (sortingAvg >= wish.acceptanceAvg) {
            acceptedWish = wish;
            break; // Accept the first one that meets the average
        }
    }
    
    let resultHTML = '';

    if (acceptedWish) {
        const type = acceptedWish.name.includes('موازي') ? 'موازي' : 'عام';
        const department = acceptedWish.name.split(' - ')[0].trim();
        
        // Save final acceptance for print
        localStorage.setItem(`finalAcceptance_${student.id}`, JSON.stringify({
            department: department,
            university: acceptedWish.city,
            type: type
        }));
        
        resultHTML = `
            <div style="background-color: var(--secondary-color); border: 2px solid var(--accent-dark-color); padding: 20px; text-align: center; border-radius: 8px;">
                <i class="fas fa-check-double" style="font-size: 2rem; color: white;"></i>
                <h4 style="font-size: 1.8rem; font-weight: bold; color: white; border-bottom: none;">${student.name} ${student.father}</h4>
                <p style="font-size: 1.3rem; color: white;">مقبول في **${department}** في جامعة **${acceptedWish.city}** (قبول ${type})</p>
            </div>
        `;
    } else {
        // Save final acceptance as rejected
        localStorage.setItem(`finalAcceptance_${student.id}`, JSON.stringify({
            department: 'جميع الرغبات مرفوضة',
            university: '',
            type: ''
        }));
        
        resultHTML = `
            <div style="background-color: var(--error-color); border: 2px solid #800000; padding: 20px; text-align: center; border-radius: 8px;">
                <i class="fas fa-times-circle" style="font-size: 2rem; color: white;"></i>
                <h4 style="font-size: 1.8rem; font-weight: bold; color: white; border-bottom: none;">${student.name} ${student.father}</h4>
                <p style="font-size: 1.3rem; color: white;">**جميع الرغبات مرفوضة**</p>
            </div>
        `;
    }

    document.getElementById('result-status-container').innerHTML = resultHTML;
};


// Function to generate and open the final student file
const printFinalFile = () => {
    if (!currentStudent) {
        showMessage('يرجى تسجيل الدخول برمز التقدم أولاً.', 'error');
        return;
    }
    
    const cardData = getStudentDetailsForCard(currentStudent.id);
    const finalAcceptance = JSON.parse(localStorage.getItem(`finalAcceptance_${currentStudent.id}`));
    
    if (!cardData || !finalAcceptance) {
        showMessage('بيانات الطالب النهائية غير كاملة.', 'error');
        return;
    }

    const printWindow = window.open('', '_blank');
    printWindow.document.write(generateFinalFileHTML(cardData, finalAcceptance));
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
};

const generateFinalFileHTML = (cardData, finalAcceptance) => {
    const { student, personalData, averages, selectedWishes, admissionCode, paymentCode, statusText } = cardData;
    const now = new Date();
    const printDate = now.toLocaleDateString('ar-SY', { year: 'numeric', month: 'long', day: 'numeric' });
    const printTime = now.toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    const grades = student.grades;
    const allSubjects = {
        'الفيزياء': grades.physics, 'الكيمياء': grades.chemistry,
        'اللغة الإنكليزيّة 1': grades.english1, 'بيولوجيا الخلية': grades.biology,
        'تاريخ العلوم الطبية': grades.history, 'الوراثة الطبية': grades.genetics,
        'الإحصاء': grades.statistics, 'اللغة الإنكليزيّة 2': grades.english2,
        'التشريح العام': grades.anatomy, 'الفيزيولوجيا الطبية': grades.physiology
    };
    
    let gradesTableRows = '';
    const subjectNames = Object.keys(allSubjects);
    for (let i = 0; i < subjectNames.length; i += 2) {
        const sub1 = subjectNames[i];
        const grade1 = allSubjects[sub1];
        const sub2 = subjectNames[i + 1];
        const grade2 = sub2 ? allSubjects[sub2] : null;

        gradesTableRows += `
            <tr>
                <td>${sub1}</td>
                <td>${grade1}</td>
                <td>${gradeToText(grade1)}</td>
                ${sub2 ? `<td>${sub2}</td><td>${grade2}</td><td>${gradeToText(grade2)}</td>` : '<td colspan="3"></td>'}
            </tr>
        `;
    }
    
    const secAvgRow = `
        <tr>
            <td colspan="3" style="text-align: center;">معدل الثانوية العامة: ${student.secAvg2400} (مئوي: ${averages.secAvgPercent})</td>
            <td colspan="3" style="text-align: center;">معدل الفرز: ${averages.sortingAvg}</td>
        </tr>
    `;

    let wishesTableRows = '';
    selectedWishes.forEach((wish, index) => {
        wishesTableRows += `
            <tr>
                <td>${index + 1}</td>
                <td>${wish.code}</td>
                <td>${wish.name}</td>
                <td>${wish.city}</td>
            </tr>
        `;
    });
    
    let wishesNote = '';
    if (selectedWishes.length < 10) {
        wishesNote = `
            <tr><td colspan="4" style="text-align: center; font-weight: bold; padding: 10px;">
                عدد الرغبات التي اخترتها في المفاضلة العامة لا يخولك للتقدم بطلب تسوية في حال رفضت جميع رغباتك.
            </td></tr>
        `;
    }
    
    const practicalGradesHTML = getPracticalGradesHTML(student.id);
    let finalAcceptanceText = '';
    
    if (finalAcceptance.department === 'جميع الرغبات مرفوضة') {
        finalAcceptanceText = finalAcceptance.department;
    } else {
        finalAcceptanceText = `بعد دراسة ملف الطالب تم قبولة في كلية **${finalAcceptance.department}** في جامعة **${finalAcceptance.university}** – نوع القبول (**${finalAcceptance.type}**).`;
    }

    return `
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <title>بطاقة المفاضلة النهائية</title>
            <link rel="stylesheet" href="style.css"> 
        </head>
        <body>
            <div class="print-area">
                <div class="print-header" style="text-align: center;">
                    <h1 style="font-size: 1.5rem;">وزارة التعليم العالي و البحث العلمي</h1>
                    <h2 style="font-size: 1.2rem;">السنة التحضيرية في الكليات الطبية</h2>
                    <h2 style="font-size: 1.2rem;">جامعة حمص</h2>
                    <h3 style="margin-top: 10px; border-bottom: none;">بطاقة مفاضلة فرز السنة التحضيرية للعام 2025-2026</h3>
                </div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px; text-align: center;">حالة الطالب: ${statusText}</h4>
                
                <p style="text-align: right; font-weight: bold;">رقم الطلب: ${admissionCode}${paymentCode}</p>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">معلومات الطالب</h4>
                <table class="print-table">
                    <tr>
                        <th>الرقم الامتحاني</th><td>${student.id}</td>
                        <th>الاسم الثلاثي</th><td>${student.name} ${student.father}</td>
                    </tr>
                    <tr>
                        <th>اسم الأم</th><td>${student.mother}</td>
                        <th>الجنسية</th><td>${student.nationality}</td>
                    </tr>
                    <tr>
                        <th>الرقم الوطني</th><td>${student.nationalId}</td>
                        <th>رقم الهاتف</th><td>${personalData.phone}</td>
                    </tr>
                    <tr>
                        <th>رقم الجوال</th><td>${personalData.mobile}</td>
                        <th>تاريخ الميلاد</th><td>${personalData.dob}</td>
                    </tr>
                    <tr>
                        <th>العنوان</th><td colspan="3">${personalData.address}</td>
                    </tr>
                </table>
                
                <div class="separator-line"></div>
                
                <p style="font-size: 1rem;">**نوع القبول في السنة التحضيرية:** عام | **الفئة التي كان بها الطالب:** الفئة السادسة عشر (16)</p>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">درجات العملي الخاصة بالطالب</h4>
                ${practicalGradesHTML}
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">درجات الطالب والمعدلات</h4>
                <table class="print-table">
                    <thead>
                        <tr>
                            <th>المادة</th><th>الدرجة</th><th>كتابةً</th>
                            <th>المادة</th><th>الدرجة</th><th>كتابةً</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${gradesTableRows}
                        ${secAvgRow}
                    </tbody>
                </table>
                
                <div class="separator-line"></div>
                
                <h4 style="border-bottom: 1px solid black; padding-bottom: 5px; margin-top: 15px;">الرغبات المدخلة</h4>
                <table class="print-table">
                    <thead>
                        <tr>
                            <th>تسلسل الرغبة</th><th>رمز الرغبة</th><th>اسم الرغبة</th><th>المدينة</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${wishesTableRows}
                        ${wishesNote}
                    </tbody>
                </table>
                
                <div class="separator-line"></div>
                
                <p style="font-size: 1.1rem; font-weight: bold; padding: 10px; border: 1px dashed black; text-align: center;">
                    ${finalAcceptanceText}
                </p>
                
                <div class="separator-line"></div>
                
                <p style="font-size: 0.9rem; text-align: right; margin-top: 15px;">
                    رقم البطاقة: ${Math.floor(100000 + Math.random() * 900000)} | تاريخ الطباعة: ${printDate} - ${printTime}
                </p>
                
                <div class="stamp">
                    ختم عام
                </div>
                
                <div class="signature-section" style="justify-content: flex-start; gap: 50px;">
                    <div style="text-align: center;">مدير شؤون الطلاب<br><strong>محمود علي أحمد</strong></div>
                </div>
                
            </div>
        </body>
        </html>
    `;
};