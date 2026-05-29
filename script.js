/*
  ============================================================
  COLLEGE PORTAL DASHBOARD - JAVASCRIPT FILE
  ============================================================
  This file adds small interactive behavior to the dashboard.

  IMPORTANT FOR BEGINNERS:
  - Keep JavaScript simple and readable.
  - Use functions for each small task.
  - You can safely edit dummy values to learn.
*/

/*
  FUNCTION: toggleSidebar()
  WHAT IT DOES:
  - Hides or shows the sidebar by adding/removing a CSS class.

  HOW TO EDIT THIS SECTION:
  - If your sidebar class/id changes in HTML/CSS, update here too.
*/
function toggleSidebar() {
  var sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("hide-sidebar");
}

/*
  FUNCTION: updateDummyData()
  WHAT IT DOES:
  - Updates card values with simple dummy data.
  - This simulates fetching data from a backend in the future.

  HOW TO EDIT THIS SECTION:
  - Replace values with real data later (API or database).
  - Keep element IDs same as in index.html.
*/
function updateDummyData() {
  var marksElement = document.getElementById("marksValue");
  var attendanceElement = document.getElementById("attendanceValue");
  var noticeElement = document.getElementById("noticeValue");

  // Marks value is synced from saved marks data.
  marksElement.textContent = calculateAverageMarks() + "%";
  attendanceElement.textContent = calculateAverageAttendance() + "%";
  noticeElement.textContent = String(noticesData.length);
}

/*
  ============================================================
  PROFILE MODULE (BEGINNER-FRIENDLY STRUCTURE)
  ============================================================
  We keep profile logic grouped into small, clear functions:
  - ProfileCard display updates
  - EditProfileModal open/close
  - ProfileImageUploader actions
  - ProfileForm validation + save
*/

// Default avatar image (SVG text avatar, works without external files)
var defaultAvatar =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">' +
      '<rect width="100%" height="100%" fill="#dbeafe"/>' +
      '<circle cx="100" cy="78" r="36" fill="#93c5fd"/>' +
      '<rect x="45" y="120" width="110" height="55" rx="27" fill="#93c5fd"/>' +
    "</svg>"
  );

var PORTAL_DB_KEY = "collegePortalDatabase";
var ROLE_STORAGE_KEY = "collegePortalActiveRole";
var ACTIVE_USER_ID_KEY = "collegePortalActiveUserId";
var ACTIVE_STUDENT_ROLL_KEY = "collegePortalActiveStudentRoll";
var LOGIN_STATUS_STORAGE_KEY = "collegePortalLoggedIn";
var defaultBanner = "linear-gradient(135deg, #2563eb, #93c5fd)";

var portalData = null;
var activeRole = "student";
var activeUserId = "";
var activeStudentRoll = "";
var noticesData = [];
var contentData = [];
var marksData = [];
var attendanceData = [];
var tempProfileImage = "";
var profileData = {};

var DEFAULT_MARKS = [
  { subject: "Mathematics", score: 84 },
  { subject: "Physics", score: 79 },
  { subject: "Chemistry", score: 81 },
  { subject: "Computer Science", score: 92 }
];
var DEFAULT_ATTENDANCE = [
  { subject: "Mathematics", percentage: 94 },
  { subject: "Physics", percentage: 89 },
  { subject: "Chemistry", percentage: 90 },
  { subject: "Computer Science", percentage: 96 }
];

function cloneArray(items) {
  return JSON.parse(JSON.stringify(items));
}

function getDefaultPortalData() {
  return {
    teachers: [
      {
        userId: "ekta.tyagi",
        passwordHash: "djb2_6aba3e38",
        name: "Mrs Ekta Tyagi",
        subject: "Mathematics",
        dob: "1985-02-14",
        university: "Sample University",
        rollNumber: "FAC-001",
        email: "ekta.tyagi@college.edu",
        phone: "9000000001",
        banner: "",
        address: "Faculty Block A",
        github: "",
        facebook: "",
        instagram: "",
        linkedin: "",
        image: defaultAvatar
      },
      {
        userId: "karmveer.singh",
        passwordHash: "djb2_6aba3e38",
        name: "Mr Karmveer Singh",
        subject: "Physics",
        dob: "1982-08-09",
        university: "Sample University",
        rollNumber: "FAC-002",
        email: "karmveer.singh@college.edu",
        phone: "9000000002",
        banner: "",
        address: "Faculty Block B",
        github: "",
        facebook: "",
        instagram: "",
        linkedin: "",
        image: defaultAvatar
      },
      {
        userId: "himani.verma",
        passwordHash: "djb2_6aba3e38",
        name: "Mrs Himani Verma",
        subject: "Computer Science",
        dob: "1987-11-22",
        university: "Sample University",
        rollNumber: "FAC-003",
        email: "himani.verma@college.edu",
        phone: "9000000003",
        banner: "",
        address: "Faculty Block C",
        github: "",
        facebook: "",
        instagram: "",
        linkedin: "",
        image: defaultAvatar
      }
    ],
    students: [
      {
        userId: "cs2026011",
        passwordHash: "djb2_aee95c7d",
        profile: {
          fullName: "Aarav Sharma",
          dob: "2005-01-15",
          university: "Sample University",
          rollNumber: "CS-2026-011",
          course: "B.Tech CSE",
          email: "aarav.sharma@college.edu",
          phone: "9876543211",
          banner: "",
          address: "Lucknow, Uttar Pradesh",
          github: "",
          facebook: "",
          instagram: "",
          linkedin: "",
          image: defaultAvatar
        },
        marks: cloneArray(DEFAULT_MARKS),
        attendance: cloneArray(DEFAULT_ATTENDANCE)
      },
      {
        userId: "cs2026012",
        passwordHash: "djb2_aee95c7d",
        profile: {
          fullName: "Ananya Singh",
          dob: "2005-02-12",
          university: "Sample University",
          rollNumber: "CS-2026-012",
          course: "B.Tech CSE",
          email: "ananya.singh@college.edu",
          phone: "9876543212",
          banner: "",
          address: "Noida, Uttar Pradesh",
          github: "",
          facebook: "",
          instagram: "",
          linkedin: "",
          image: defaultAvatar
        },
        marks: cloneArray(DEFAULT_MARKS),
        attendance: cloneArray(DEFAULT_ATTENDANCE)
      }
    ],
    notices: ["Assignment uploaded", "Exam schedule released", "New notice posted"],
    content: [
      {
        id: "content-1",
        title: "Mathematics Unit 1 Notes",
        course: "B.Tech CSE",
        fileName: "Mathematics Unit 1 Notes.pdf",
        fileData: "",
        description: "Fundamentals and solved examples uploaded by faculty.",
        uploadedBy: "Faculty"
      }
    ]
  };
}

function loadPortalData() {
  var stored = localStorage.getItem(PORTAL_DB_KEY);
  if (!stored) {
    portalData = getDefaultPortalData();
    savePortalData();
    return;
  }
  try {
    portalData = JSON.parse(stored);
  } catch (error) {
    portalData = getDefaultPortalData();
    savePortalData();
  }
  migrateLegacyPlainTextPasswords();
  enforceTeacherAccounts();
}

function savePortalData() {
  localStorage.setItem(PORTAL_DB_KEY, JSON.stringify(portalData));
}

function hashPassword(passwordText) {
  // Lightweight hash for client-side demo; use backend auth in production.
  var hash = 5381;
  for (var i = 0; i < passwordText.length; i += 1) {
    hash = (hash * 33) ^ passwordText.charCodeAt(i);
  }
  return "djb2_" + (hash >>> 0).toString(16);
}

function verifyPassword(storedHash, plainPassword) {
  if (!storedHash || !plainPassword) return false;
  return storedHash === hashPassword(plainPassword);
}

function migrateLegacyPlainTextPasswords() {
  var didChange = false;
  portalData.teachers.forEach(function (teacher) {
    if (teacher.password && !teacher.passwordHash) {
      teacher.passwordHash = hashPassword(teacher.password);
      delete teacher.password;
      didChange = true;
    }
  });
  portalData.students.forEach(function (student) {
    if (student.password && !student.passwordHash) {
      student.passwordHash = hashPassword(student.password);
      delete student.password;
      didChange = true;
    }
  });
  if (didChange) savePortalData();
}

function enforceTeacherAccounts() {
  var requiredTeachers = getDefaultPortalData().teachers;
  portalData.teachers = requiredTeachers.map(function (requiredTeacher) {
    var existingTeacher = portalData.teachers.find(function (teacher) {
      return teacher.userId === requiredTeacher.userId;
    });
    if (!existingTeacher) return requiredTeacher;
    return {
      userId: requiredTeacher.userId,
      passwordHash: requiredTeacher.passwordHash,
      name: requiredTeacher.name,
      subject: existingTeacher.subject || requiredTeacher.subject,
      dob: existingTeacher.dob || requiredTeacher.dob,
      university: existingTeacher.university || requiredTeacher.university,
      rollNumber: requiredTeacher.rollNumber,
      email: existingTeacher.email || requiredTeacher.email,
      phone: existingTeacher.phone || requiredTeacher.phone,
      banner: existingTeacher.banner || requiredTeacher.banner,
      address: existingTeacher.address || requiredTeacher.address,
      github: existingTeacher.github || requiredTeacher.github,
      facebook: existingTeacher.facebook || requiredTeacher.facebook,
      instagram: existingTeacher.instagram || requiredTeacher.instagram,
      linkedin: existingTeacher.linkedin || requiredTeacher.linkedin,
      image: existingTeacher.image || requiredTeacher.image
    };
  });
  savePortalData();
}

function isLoggedIn() {
  return localStorage.getItem(LOGIN_STATUS_STORAGE_KEY) === "yes";
}

function setLoginStatus(loggedIn) {
  localStorage.setItem(LOGIN_STATUS_STORAGE_KEY, loggedIn ? "yes" : "no");
}

function getStudentByUserId(userId) {
  return portalData.students.find(function (student) {
    return student.userId.toLowerCase() === userId.toLowerCase();
  });
}

function getTeacherByUserId(userId) {
  return portalData.teachers.find(function (teacher) {
    return teacher.userId.toLowerCase() === userId.toLowerCase();
  });
}

function getStudentByRoll(rollNumber) {
  return portalData.students.find(function (student) {
    return student.profile.rollNumber === rollNumber;
  });
}

function getCurrentStudentRecord() {
  if (activeRole === "student") {
    return getStudentByUserId(activeUserId);
  }
  return getStudentByRoll(activeStudentRoll) || portalData.students[0];
}

function getCurrentTeacherRecord() {
  return getTeacherByUserId(activeUserId) || portalData.teachers[0];
}

function getTeacherProfileData() {
  var teacher = getCurrentTeacherRecord();
  if (!teacher) return {};
  return {
    fullName: teacher.name || "Faculty",
    dob: teacher.dob || "",
    university: teacher.university || "Sample University",
    rollNumber: teacher.rollNumber || "-",
    email: teacher.email || "",
    phone: teacher.phone || "",
    banner: teacher.banner || "",
    address: teacher.address || "",
    github: teacher.github || "",
    facebook: teacher.facebook || "",
    instagram: teacher.instagram || "",
    linkedin: teacher.linkedin || "",
    image: teacher.image || defaultAvatar
  };
}

function syncSessionDataFromCurrentStudent() {
  var student = getCurrentStudentRecord();
  if (!student) return;
  activeStudentRoll = student.profile.rollNumber;
  localStorage.setItem(ACTIVE_STUDENT_ROLL_KEY, activeStudentRoll);
  if (activeRole === "teacher") {
    profileData = JSON.parse(JSON.stringify(getTeacherProfileData()));
  } else {
    profileData = JSON.parse(JSON.stringify(student.profile));
  }
  marksData = JSON.parse(JSON.stringify(student.marks));
  attendanceData = JSON.parse(JSON.stringify(student.attendance));
}

function persistCurrentStudentData() {
  var student = getCurrentStudentRecord();
  if (!student) return;
  student.profile = JSON.parse(JSON.stringify(profileData));
  student.marks = JSON.parse(JSON.stringify(marksData));
  student.attendance = JSON.parse(JSON.stringify(attendanceData));
  savePortalData();
}

function setPortalVisibility(showPortal) {
  var authScreen = document.getElementById("authScreen");
  var portalApp = document.getElementById("portalApp");
  if (showPortal) {
    authScreen.classList.add("hidden");
    portalApp.classList.remove("hidden");
  } else {
    authScreen.classList.remove("hidden");
    portalApp.classList.add("hidden");
  }
}

function showSaveToast() {
  var toast = document.getElementById("saveToast");
  toast.classList.remove("hidden");
  setTimeout(function () {
    toast.classList.add("hidden");
  }, 1800);
}

function formatDateForDisplay(rawDate) {
  if (!rawDate) return "-";
  var dateObject = new Date(rawDate);
  if (Number.isNaN(dateObject.getTime())) return "-";
  return dateObject.toLocaleDateString();
}

function isValidEmail(emailText) {
  if (!emailText) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailText);
}

function isValidDate(dateText) {
  var date = new Date(dateText);
  return !Number.isNaN(date.getTime());
}

function isValidUrl(urlText) {
  if (!urlText) return true;
  try {
    new URL(urlText);
    return true;
  } catch (error) {
    return false;
  }
}

function updateRoleBadge() {
  var roleBadge = document.getElementById("activeRoleBadge");
  roleBadge.textContent = activeRole === "teacher" ? "Teacher" : "Student";
}

function getSidebarDisplayName() {
  if (activeRole === "teacher") {
    var teacher = getTeacherByUserId(activeUserId);
    return teacher ? teacher.name : "Teacher";
  }
  return profileData.fullName || "Student";
}

function calculateAverageMarks() {
  if (!marksData.length) return 0;
  var total = marksData.reduce(function (sum, item) {
    return sum + Number(item.score || 0);
  }, 0);
  return Math.round(total / marksData.length);
}

function calculateAverageAttendance() {
  if (!attendanceData.length) return 0;
  var total = attendanceData.reduce(function (sum, item) {
    return sum + Number(item.percentage || 0);
  }, 0);
  return Math.round(total / attendanceData.length);
}

function updateDummyData() {
  document.getElementById("marksValue").textContent = calculateAverageMarks() + "%";
  document.getElementById("attendanceValue").textContent = calculateAverageAttendance() + "%";
  document.getElementById("noticeValue").textContent = String(noticesData.length);
}

function getSelectedStudentLabel() {
  var student = getStudentByRoll(activeStudentRoll);
  if (!student) return "No student selected";
  return student.profile.fullName + " (" + student.profile.rollNumber + ")";
}

function updateProfilePageVisibility() {
  var teacherView = document.getElementById("teacherProfileView");
  var studentContent = document.getElementById("studentProfileContent");
  if (!teacherView || !studentContent) return;

  if (activeRole === "teacher") {
    teacherView.classList.remove("hidden");
    studentContent.classList.add("hidden");
    renderTeacherProfileView();
  } else {
    teacherView.classList.add("hidden");
    studentContent.classList.remove("hidden");
  }
}

function renderTeacherProfileView() {
  var teacher = getCurrentTeacherRecord();
  if (!teacher) return;
  document.getElementById("teacherProfileName").textContent = teacher.name || "-";
  document.getElementById("teacherProfilePhone").textContent = teacher.phone || "-";
  document.getElementById("teacherProfileRole").textContent = "Teacher";
  document.getElementById("teacherProfileSubject").textContent = teacher.subject || "-";
}

function buildAllStudentsPickerHtml(selectedRoll) {
  var students = getTeacherStudentsData();
  if (!students.length) {
    return '<p class="teacher-search-empty">No students available.</p>';
  }

  return (
    '<div class="marks-table-wrapper"><table class="teacher-search-table"><thead><tr>' +
    "<th>Student Name</th><th>Course</th><th>Roll Number</th><th>Email</th>" +
    "</tr></thead><tbody>" +
    students
      .map(function (student) {
        var selectedClass =
          student.rollNumber === selectedRoll ? " selected-student-row" : "";
        return (
          '<tr class="teacher-student-row' +
          selectedClass +
          '" data-roll="' +
          student.rollNumber +
          '">' +
          "<td>" +
          student.name +
          "</td>" +
          "<td>" +
          student.course +
          "</td>" +
          "<td>" +
          student.rollNumber +
          "</td>" +
          "<td>" +
          student.email +
          "</td></tr>"
        );
      })
      .join("") +
    "</tbody></table></div>"
  );
}

function attachStudentPickerListeners(container, onSelectRoll) {
  var rows = container.querySelectorAll(".teacher-student-row");
  rows.forEach(function (row) {
    row.addEventListener("click", function () {
      onSelectRoll(row.getAttribute("data-roll"));
    });
  });
}

function renderMarksStudentPicker() {
  var pickerCard = document.getElementById("marksStudentPickerCard");
  var pickerContainer = document.getElementById("marksStudentPicker");
  if (!pickerCard || !pickerContainer) return;

  if (activeRole !== "teacher") {
    pickerCard.classList.add("hidden");
    return;
  }

  pickerCard.classList.remove("hidden");
  pickerContainer.innerHTML = buildAllStudentsPickerHtml(activeStudentRoll);
  attachStudentPickerListeners(pickerContainer, selectTeacherStudent);
}

function renderAttendanceStudentPicker() {
  var pickerCard = document.getElementById("attendanceStudentPickerCard");
  var pickerContainer = document.getElementById("attendanceStudentPicker");
  if (!pickerCard || !pickerContainer) return;

  if (activeRole !== "teacher") {
    pickerCard.classList.add("hidden");
    return;
  }

  pickerCard.classList.remove("hidden");
  pickerContainer.innerHTML = buildAllStudentsPickerHtml(activeStudentRoll);
  attachStudentPickerListeners(pickerContainer, selectTeacherStudent);
}

function fillTeacherStudentProfileForm(studentRecord) {
  var profileForm = document.getElementById("teacherStudentProfileForm");
  var hint = document.getElementById("selectStudentProfileHint");
  if (!profileForm || !hint) return;

  if (!studentRecord) {
    profileForm.classList.add("hidden");
    hint.classList.remove("hidden");
    return;
  }

  profileForm.classList.remove("hidden");
  hint.classList.add("hidden");
  document.getElementById("editStudentName").value = studentRecord.profile.fullName || "";
  document.getElementById("editStudentCourse").value = studentRecord.profile.course || "";
  document.getElementById("editStudentRoll").value = studentRecord.profile.rollNumber || "";
  document.getElementById("editStudentEmail").value = studentRecord.profile.email || "";
  document.getElementById("editStudentPhone").value = studentRecord.profile.phone || "";
  document.getElementById("editStudentAddress").value = studentRecord.profile.address || "";
  document.getElementById("editStudentProfileError").textContent = "";
}

function saveTeacherStudentProfile(event) {
  event.preventDefault();
  if (activeRole !== "teacher") return;

  var student = getStudentByRoll(activeStudentRoll);
  var errorElement = document.getElementById("editStudentProfileError");
  if (!student) {
    errorElement.textContent = "Select a student first.";
    return;
  }

  var name = document.getElementById("editStudentName").value.trim();
  var course = document.getElementById("editStudentCourse").value.trim();
  var rollNumber = document.getElementById("editStudentRoll").value.trim();
  var email = document.getElementById("editStudentEmail").value.trim();
  var phone = document.getElementById("editStudentPhone").value.trim();
  var address = document.getElementById("editStudentAddress").value.trim();

  if (!name || !course || !rollNumber || !email) {
    errorElement.textContent = "Name, course, roll number, and email are required.";
    return;
  }
  if (!isValidEmail(email)) {
    errorElement.textContent = "Please enter a valid email address.";
    return;
  }

  var rollExists = portalData.students.some(function (item) {
    return (
      item.profile.rollNumber.toLowerCase() === rollNumber.toLowerCase() &&
      item.profile.rollNumber !== student.profile.rollNumber
    );
  });
  if (rollExists) {
    errorElement.textContent = "Roll number already exists for another student.";
    return;
  }

  errorElement.textContent = "";
  student.profile.fullName = name;
  student.profile.course = course;
  student.profile.rollNumber = rollNumber;
  student.profile.email = email;
  student.profile.phone = phone || "-";
  student.profile.address = address || "-";

  if (rollNumber !== activeStudentRoll) {
    activeStudentRoll = rollNumber;
    localStorage.setItem(ACTIVE_STUDENT_ROLL_KEY, activeStudentRoll);
  }

  savePortalData();
  populateCourseFilterOptions();
  renderTeacherSearchResults();
  renderMarksStudentPicker();
  renderAttendanceStudentPicker();
  fillTeacherStudentProfileForm(student);
  showSaveToast();
}

function updateDashboardRoleView() {
  var infoCardsSection = document.querySelector(".info-cards");
  var welcomeHeading = document.querySelector(".welcome-section h3");
  var welcomeText = document.querySelector(".welcome-section p");
  if (!infoCardsSection || !welcomeHeading || !welcomeText) return;

  if (activeRole === "teacher") {
    infoCardsSection.classList.add("hidden");
    welcomeHeading.textContent = "Welcome Teacher";
    welcomeText.textContent = "Manage students, content, and notices from your portal.";
  } else {
    infoCardsSection.classList.remove("hidden");
    welcomeHeading.textContent = "Welcome Student";
    welcomeText.textContent = "Track your marks, attendance, and updates easily.";
  }
}

function getBannerStyleValue() {
  return profileData.banner ? 'url("' + profileData.banner + '")' : defaultBanner;
}

function renderProfileCard() {
  document.getElementById("profileDisplayName").textContent = profileData.fullName || "-";
  document.getElementById("profileDisplayDob").textContent = formatDateForDisplay(profileData.dob);
  document.getElementById("profileDisplayUniversity").textContent = profileData.university || "-";
  document.getElementById("profileDisplayRoll").textContent = profileData.rollNumber || "-";
  document.getElementById("profileDisplayEmail").textContent = profileData.email || "-";
  document.getElementById("profileDisplayImage").src = profileData.image || defaultAvatar;
  document.getElementById("profileDisplayBanner").style.backgroundImage = getBannerStyleValue();
  document.querySelector(".student-name").textContent = getSidebarDisplayName();
}

function fillProfilePageForm() {
  document.getElementById("fullNameInput").value = profileData.fullName || "";
  document.getElementById("dobInput").value = profileData.dob || "";
  document.getElementById("universityInput").value = profileData.university || "";
  document.getElementById("rollNumberInput").value = profileData.rollNumber || "";
  document.getElementById("phoneInput").value = profileData.phone || "";
  document.getElementById("emailInput").value = profileData.email || "";
  document.getElementById("bannerInput").value = profileData.banner || "";
  document.getElementById("addressInput").value = profileData.address || "";
  document.getElementById("githubInput").value = profileData.github || "";
  document.getElementById("facebookInput").value = profileData.facebook || "";
  document.getElementById("instagramInput").value = profileData.instagram || "";
  document.getElementById("linkedinInput").value = profileData.linkedin || "";
  tempProfileImage = profileData.image || defaultAvatar;
  document.getElementById("profileImagePreview").src = tempProfileImage;
  document.getElementById("formErrorMessage").textContent = "";
}

function updateSocialLink(elementId, urlValue) {
  var linkElement = document.getElementById(elementId);
  if (urlValue) {
    linkElement.href = urlValue;
    linkElement.classList.remove("disabled-link");
  } else {
    linkElement.href = "#";
    linkElement.classList.add("disabled-link");
  }
}

function renderSocialLinks() {
  updateSocialLink("githubLink", profileData.github);
  updateSocialLink("facebookLink", profileData.facebook);
  updateSocialLink("instagramLink", profileData.instagram);
  updateSocialLink("linkedinLink", profileData.linkedin);
}

function handleProfileImageChange(event) {
  var selectedFile = event.target.files[0];
  if (!selectedFile) return;
  var fileReader = new FileReader();
  fileReader.onload = function (loadEvent) {
    tempProfileImage = loadEvent.target.result;
    document.getElementById("profileImagePreview").src = tempProfileImage;
  };
  fileReader.readAsDataURL(selectedFile);
}

function resetProfileImageToDefault() {
  tempProfileImage = defaultAvatar;
  document.getElementById("profileImagePreview").src = defaultAvatar;
  document.getElementById("profileImageInput").value = "";
}

function saveProfilePageData() {
  if (activeRole === "teacher") return;

  var dob = document.getElementById("dobInput").value;
  var phone = document.getElementById("phoneInput").value.trim();
  var email = document.getElementById("emailInput").value.trim();
  var banner = document.getElementById("bannerInput").value.trim();
  var address = document.getElementById("addressInput").value.trim();
  var github = document.getElementById("githubInput").value.trim();
  var facebook = document.getElementById("facebookInput").value.trim();
  var instagram = document.getElementById("instagramInput").value.trim();
  var linkedin = document.getElementById("linkedinInput").value.trim();
  var errorMessageElement = document.getElementById("formErrorMessage");

  if (!isValidDate(dob)) {
    errorMessageElement.textContent = "Stored Date of Birth is invalid.";
    return;
  }
  if (!isValidEmail(email)) {
    errorMessageElement.textContent = "Please enter a valid email address.";
    return;
  }
  if (!isValidUrl(banner) || !isValidUrl(github) || !isValidUrl(facebook) || !isValidUrl(instagram) || !isValidUrl(linkedin)) {
    errorMessageElement.textContent = "Please enter valid URLs.";
    return;
  }

  errorMessageElement.textContent = "";
  profileData.phone = phone;
  profileData.email = email;
  profileData.banner = banner;
  profileData.address = address;
  profileData.github = github;
  profileData.facebook = facebook;
  profileData.instagram = instagram;
  profileData.linkedin = linkedin;
  profileData.image = tempProfileImage || defaultAvatar;
  persistCurrentStudentData();
  renderProfileCard();
  renderSocialLinks();
  showSaveToast();
}

function renderMarksTable() {
  var marksTableBody = document.getElementById("marksTableBody");
  var roleHint = document.getElementById("marksRoleHint");
  var saveMarksButton = document.getElementById("saveMarksButton");
  marksTableBody.innerHTML = "";

  marksData.forEach(function (item, index) {
    var row = document.createElement("tr");
    var subjectCell = document.createElement("td");
    subjectCell.textContent = item.subject;
    var marksCell = document.createElement("td");
    var marksInput = document.createElement("input");
    marksInput.type = "number";
    marksInput.min = "0";
    marksInput.max = "100";
    marksInput.value = item.score;
    marksInput.setAttribute("data-index", String(index));
    marksInput.className = "marks-input";
    if (activeRole !== "teacher") marksInput.setAttribute("readonly", "readonly");
    marksCell.appendChild(marksInput);
    row.appendChild(subjectCell);
    row.appendChild(marksCell);
    marksTableBody.appendChild(row);
  });

  if (activeRole === "teacher") {
    roleHint.textContent =
      "Teacher mode: Editing marks for " + getSelectedStudentLabel() + ". Select any student above.";
    saveMarksButton.classList.remove("hidden");
  } else {
    roleHint.textContent = "Student mode: Marks are view-only.";
    saveMarksButton.classList.add("hidden");
  }
}

function saveMarksData() {
  if (activeRole !== "teacher") return;
  var marksInputs = document.querySelectorAll(".marks-input");
  var errorMessageElement = document.getElementById("marksErrorMessage");
  var updatedMarks = [];

  for (var i = 0; i < marksInputs.length; i += 1) {
    var value = Number(marksInputs[i].value);
    if (Number.isNaN(value) || value < 0 || value > 100) {
      errorMessageElement.textContent = "Each mark must be a number between 0 and 100.";
      return;
    }
    updatedMarks.push({ subject: marksData[i].subject, score: value });
  }
  errorMessageElement.textContent = "";
  marksData = updatedMarks;
  persistCurrentStudentData();
  updateDummyData();
  showSaveToast();
}

function renderAttendanceTable() {
  var attendanceTableBody = document.getElementById("attendanceTableBody");
  var roleHint = document.getElementById("attendanceRoleHint");
  var saveAttendanceButton = document.getElementById("saveAttendanceButton");
  attendanceTableBody.innerHTML = "";

  attendanceData.forEach(function (item, index) {
    var row = document.createElement("tr");
    var subjectCell = document.createElement("td");
    subjectCell.textContent = item.subject;
    var attendanceCell = document.createElement("td");
    var attendanceInput = document.createElement("input");
    attendanceInput.type = "number";
    attendanceInput.min = "0";
    attendanceInput.max = "100";
    attendanceInput.value = item.percentage;
    attendanceInput.setAttribute("data-index", String(index));
    attendanceInput.className = "attendance-input";
    if (activeRole !== "teacher") attendanceInput.setAttribute("readonly", "readonly");
    attendanceCell.appendChild(attendanceInput);
    row.appendChild(subjectCell);
    row.appendChild(attendanceCell);
    attendanceTableBody.appendChild(row);
  });

  if (activeRole === "teacher") {
    roleHint.textContent =
      "Teacher mode: Editing attendance for " +
      getSelectedStudentLabel() +
      ". Select any student above.";
    saveAttendanceButton.classList.remove("hidden");
  } else {
    roleHint.textContent = "Student mode: Attendance is view-only.";
    saveAttendanceButton.classList.add("hidden");
  }
}

function saveAttendanceData() {
  if (activeRole !== "teacher") return;
  var attendanceInputs = document.querySelectorAll(".attendance-input");
  var errorMessageElement = document.getElementById("attendanceErrorMessage");
  var updatedAttendance = [];

  for (var i = 0; i < attendanceInputs.length; i += 1) {
    var value = Number(attendanceInputs[i].value);
    if (Number.isNaN(value) || value < 0 || value > 100) {
      errorMessageElement.textContent = "Each attendance value must be between 0 and 100.";
      return;
    }
    updatedAttendance.push({ subject: attendanceData[i].subject, percentage: value });
  }
  errorMessageElement.textContent = "";
  attendanceData = updatedAttendance;
  persistCurrentStudentData();
  updateDummyData();
  showSaveToast();
}

function renderNotices() {
  var noticesList = document.getElementById("noticesList");
  var noticesRoleHint = document.getElementById("noticesRoleHint");
  var noticeEditorCard = document.getElementById("noticeEditorCard");
  noticesList.innerHTML = "";

  if (!noticesData.length) {
    var emptyItem = document.createElement("li");
    emptyItem.textContent = "No notices available.";
    noticesList.appendChild(emptyItem);
  } else {
    noticesData.forEach(function (notice, index) {
      var listItem = document.createElement("li");
      listItem.className = "notice-item";
      var textSpan = document.createElement("span");
      textSpan.className = "notice-text";
      textSpan.textContent = notice;
      listItem.appendChild(textSpan);
      if (activeRole === "teacher") {
        var deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "notice-delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function () {
          noticesData.splice(index, 1);
          portalData.notices = noticesData;
          savePortalData();
          renderNotices();
          updateDummyData();
          showSaveToast();
        });
        listItem.appendChild(deleteButton);
      }
      noticesList.appendChild(listItem);
    });
  }

  if (activeRole === "teacher") {
    noticesRoleHint.textContent = "Teacher mode: You can add or remove notices.";
    noticeEditorCard.classList.remove("hidden");
  } else {
    noticesRoleHint.textContent = "Student mode: Notices are view-only.";
    noticeEditorCard.classList.add("hidden");
  }
}

function addNotice() {
  if (activeRole !== "teacher") return;
  var noticeInput = document.getElementById("noticeInput");
  var noticeErrorMessage = document.getElementById("noticeErrorMessage");
  var newNotice = noticeInput.value.trim();
  if (!newNotice) {
    noticeErrorMessage.textContent = "Notice text cannot be empty.";
    return;
  }
  noticeErrorMessage.textContent = "";
  noticesData.unshift(newNotice);
  portalData.notices = noticesData;
  savePortalData();
  noticeInput.value = "";
  renderNotices();
  updateDummyData();
  showSaveToast();
}

function renderContentList() {
  var contentListContainer = document.getElementById("contentListContainer");
  var contentRoleHint = document.getElementById("contentRoleHint");
  var contentUploadCard = document.getElementById("contentUploadCard");
  if (activeRole === "teacher") {
    contentRoleHint.textContent = "Teacher mode: You can upload content. Students can view it.";
    contentUploadCard.classList.remove("hidden");
  } else {
    contentRoleHint.textContent = "Student mode: You can view content uploaded by faculty.";
    contentUploadCard.classList.add("hidden");
  }
  if (!contentData.length) {
    contentListContainer.innerHTML = '<p class="teacher-search-empty">No content uploaded yet.</p>';
    return;
  }
  contentListContainer.innerHTML = contentData.map(function (item) {
    var contentHref = item.fileData || item.link || "#";
    var contentLabel = item.fileName || "Open Content";
    return (
      '<article class="content-item">' +
      '<h5 class="content-title">' + item.title + "</h5>" +
      '<p class="content-meta"><strong>Course:</strong> ' + item.course + "</p>" +
      '<p class="content-meta"><strong>Uploaded By:</strong> ' + (item.uploadedBy || "Faculty") + "</p>" +
      '<p class="content-meta"><strong>File:</strong> ' + contentLabel + "</p>" +
      '<p class="content-description">' + (item.description || "-") + "</p>" +
      '<a class="social-link" href="' + contentHref + '" target="_blank" rel="noopener noreferrer" download="' + contentLabel + '">View PDF</a>' +
      "</article>"
    );
  }).join("");
}

function uploadFacultyContent(event) {
  event.preventDefault();
  if (activeRole !== "teacher") return;
  var title = document.getElementById("contentTitleInput").value.trim();
  var course = document.getElementById("contentCourseInput").value.trim();
  var fileInput = document.getElementById("contentFileInput");
  var selectedFile = fileInput.files[0];
  var description = document.getElementById("contentDescriptionInput").value.trim();
  var errorElement = document.getElementById("contentErrorMessage");
  if (!title || !course || !selectedFile) {
    errorElement.textContent = "Title, course, and PDF file are required.";
    return;
  }
  if (selectedFile.type !== "application/pdf") {
    errorElement.textContent = "Please upload only PDF files.";
    return;
  }

  var fileReader = new FileReader();
  fileReader.onload = function (loadEvent) {
    errorElement.textContent = "";
    contentData.unshift({
      id: "content-" + Date.now(),
      title: title,
      course: course,
      fileName: selectedFile.name,
      fileData: loadEvent.target.result,
      description: description || "-",
      uploadedBy: getSidebarDisplayName()
    });
    portalData.content = contentData;
    savePortalData();
    event.target.reset();
    renderContentList();
    showSaveToast();
  };
  fileReader.onerror = function () {
    errorElement.textContent = "Could not read the selected PDF file.";
  };
  fileReader.readAsDataURL(selectedFile);
}

function getTeacherStudentSearchFilters() {
  return {
    selectedCourse: document.getElementById("teacherCourseFilter").value,
    nameQuery: document.getElementById("teacherStudentNameFilter").value.trim().toLowerCase()
  };
}

function getTeacherStudentsData() {
  return portalData.students.map(function (student) {
    return {
      name: student.profile.fullName,
      course: student.profile.course || "-",
      rollNumber: student.profile.rollNumber,
      email: student.profile.email || "-",
      phone: student.profile.phone || "-",
      address: student.profile.address || "-",
      userId: student.userId
    };
  });
}

function populateCourseFilterOptions() {
  var courseFilter = document.getElementById("teacherCourseFilter");
  var uniqueCourses = [];
  courseFilter.innerHTML = '<option value="">All Courses</option>';
  getTeacherStudentsData().forEach(function (student) {
    if (student.course !== "-" && uniqueCourses.indexOf(student.course) === -1) {
      uniqueCourses.push(student.course);
    }
  });
  uniqueCourses.sort().forEach(function (course) {
    var option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    courseFilter.appendChild(option);
  });
}

function selectTeacherStudent(rollNumber) {
  var student = getStudentByRoll(rollNumber);
  if (!student) return;

  activeStudentRoll = rollNumber;
  localStorage.setItem(ACTIVE_STUDENT_ROLL_KEY, activeStudentRoll);
  marksData = JSON.parse(JSON.stringify(student.marks));
  attendanceData = JSON.parse(JSON.stringify(student.attendance));
  profileData = JSON.parse(JSON.stringify(getTeacherProfileData()));

  fillTeacherStudentProfileForm(student);
  renderTeacherSearchResults();
  renderMarksStudentPicker();
  renderAttendanceStudentPicker();
  renderMarksTable();
  renderAttendanceTable();
  renderProfileCard();
  updateDummyData();
}

function renderTeacherSearchResults() {
  var resultsContainer = document.getElementById("teacherSearchResults");
  var filters = getTeacherStudentSearchFilters();
  var filteredStudents = getTeacherStudentsData().filter(function (student) {
    var byCourse = !filters.selectedCourse || student.course === filters.selectedCourse;
    var byName = !filters.nameQuery || student.name.toLowerCase().indexOf(filters.nameQuery) !== -1;
    return byCourse && byName;
  });

  if (!filteredStudents.length) {
    resultsContainer.innerHTML = '<p class="teacher-search-empty">No students found for selected filters.</p>';
    return;
  }

  resultsContainer.innerHTML =
    '<div class="marks-table-wrapper"><table class="teacher-search-table"><thead><tr>' +
    "<th>Student Name</th><th>Course</th><th>Roll Number</th><th>Email</th>" +
    "</tr></thead><tbody>" +
    filteredStudents.map(function (student) {
      var selectedClass =
        student.rollNumber === activeStudentRoll ? " selected-student-row" : "";
      return (
        '<tr class="teacher-student-row' + selectedClass + '" data-roll="' + student.rollNumber + '">' +
        "<td>" + student.name + "</td>" +
        "<td>" + student.course + "</td>" +
        "<td>" + student.rollNumber + "</td>" +
        "<td>" + student.email + "</td></tr>"
      );
    }).join("") +
    "</tbody></table></div><p class=\"card-note\">Click a student row to edit their profile here. Use Marks and Attendance pages to update scores.</p>";

  var rows = resultsContainer.querySelectorAll(".teacher-student-row");
  rows.forEach(function (row) {
    row.addEventListener("click", function () {
      selectTeacherStudent(row.getAttribute("data-roll"));
    });
  });
}

function setupTeacherStudentSearch() {
  var courseFilter = document.getElementById("teacherCourseFilter");
  var nameFilter = document.getElementById("teacherStudentNameFilter");
  populateCourseFilterOptions();
  courseFilter.addEventListener("change", renderTeacherSearchResults);
  nameFilter.addEventListener("input", renderTeacherSearchResults);
  renderTeacherSearchResults();
  fillTeacherStudentProfileForm(getStudentByRoll(activeStudentRoll));
}

function updateTeacherStudentsPageVisibility() {
  var studentsNavLink = document.getElementById("studentsNavLink");
  var studentsPage = document.getElementById("studentsPage");
  if (activeRole === "teacher") {
    studentsNavLink.classList.remove("hidden");
  } else {
    studentsNavLink.classList.add("hidden");
    studentsPage.classList.add("hidden");
  }
}

function addStudentToPortal(event) {
  event.preventDefault();
  if (activeRole !== "teacher") return;
  var name = document.getElementById("newStudentName").value.trim();
  var course = document.getElementById("newStudentCourse").value.trim();
  var rollNumber = document.getElementById("newStudentRoll").value.trim();
  var userId = document.getElementById("newStudentUserId").value.trim();
  var password = document.getElementById("newStudentPassword").value.trim();
  var email = document.getElementById("newStudentEmail").value.trim();
  var phone = document.getElementById("newStudentPhone").value.trim();
  var address = document.getElementById("newStudentAddress").value.trim();
  var errorElement = document.getElementById("addStudentErrorMessage");

  if (!name || !course || !rollNumber || !userId || !password || !email) {
    errorElement.textContent = "Name, course, roll, user ID, password, and email are required.";
    return;
  }
  if (!isValidEmail(email)) {
    errorElement.textContent = "Please enter a valid student email address.";
    return;
  }
  var userExists = portalData.students.some(function (student) {
    return student.userId.toLowerCase() === userId.toLowerCase();
  });
  var rollExists = portalData.students.some(function (student) {
    return student.profile.rollNumber.toLowerCase() === rollNumber.toLowerCase();
  });
  if (userExists || rollExists) {
    errorElement.textContent = "Student user ID or roll number already exists.";
    return;
  }

  portalData.students.push({
    userId: userId,
    passwordHash: hashPassword(password),
    profile: {
      fullName: name,
      dob: "2005-01-01",
      university: "Sample University",
      rollNumber: rollNumber,
      course: course,
      email: email,
      phone: phone || "-",
      banner: "",
      address: address || "-",
      github: "",
      facebook: "",
      instagram: "",
      linkedin: "",
      image: defaultAvatar
    },
    marks: cloneArray(DEFAULT_MARKS),
    attendance: cloneArray(DEFAULT_ATTENDANCE)
  });
  savePortalData();
  errorElement.textContent = "";
  event.target.reset();
  populateCourseFilterOptions();
  renderTeacherSearchResults();
  selectTeacherStudent(rollNumber);
  showSaveToast();
}

function attemptLogin() {
  var selectedRole = document.getElementById("loginRoleSelect").value;
  var userId = document.getElementById("loginUserIdInput").value.trim();
  var enteredPassword = document.getElementById("loginPasswordInput").value.trim();
  var loginError = document.getElementById("loginErrorMessage");

  if (!userId || !enteredPassword) {
    loginError.textContent = "User ID and password are required.";
    return;
  }

  var isValid = false;
  if (selectedRole === "teacher") {
    var teacher = getTeacherByUserId(userId);
    isValid = !!teacher && verifyPassword(teacher.passwordHash, enteredPassword);
  } else {
    var student = getStudentByUserId(userId);
    isValid = !!student && verifyPassword(student.passwordHash, enteredPassword);
  }

  if (!isValid) {
    loginError.textContent = "Invalid credentials for selected role.";
    return;
  }

  activeRole = selectedRole;
  activeUserId = userId;
  localStorage.setItem(ROLE_STORAGE_KEY, activeRole);
  localStorage.setItem(ACTIVE_USER_ID_KEY, activeUserId);
  setLoginStatus(true);
  loginError.textContent = "";
  document.getElementById("loginPasswordInput").value = "";

  if (activeRole === "teacher") {
    activeStudentRoll = localStorage.getItem(ACTIVE_STUDENT_ROLL_KEY) || portalData.students[0].profile.rollNumber;
  }
  syncSessionDataFromCurrentStudent();
  noticesData = portalData.notices || [];
  contentData = portalData.content || [];
  setPortalVisibility(true);
  refreshPortalUI();
  showPage("dashboard");
}

function logoutUser() {
  setLoginStatus(false);
  localStorage.removeItem(ACTIVE_USER_ID_KEY);
  setPortalVisibility(false);
  document.getElementById("loginPasswordInput").value = "";
}

function showPage(pageName) {
  var pageIds = ["dashboardPage", "studentsPage", "contentPage", "profilePage", "marksPage", "attendancePage", "noticesPage"];
  pageIds.forEach(function (id) {
    document.getElementById(id).classList.add("hidden");
  });
  var pageTitle = document.getElementById("pageTitle");
  var effectivePage = pageName;

  if (pageName === "students" && activeRole !== "teacher") {
    effectivePage = "dashboard";
  }
  if (effectivePage === "students") {
    document.getElementById("studentsPage").classList.remove("hidden");
    pageTitle.textContent = "Students";
  } else if (effectivePage === "content") {
    document.getElementById("contentPage").classList.remove("hidden");
    pageTitle.textContent = "Content";
  } else if (effectivePage === "profile") {
    document.getElementById("profilePage").classList.remove("hidden");
    pageTitle.textContent = "Profile";
    updateProfilePageVisibility();
  } else if (effectivePage === "marks") {
    document.getElementById("marksPage").classList.remove("hidden");
    pageTitle.textContent = "Marks";
    renderMarksStudentPicker();
    renderMarksTable();
  } else if (effectivePage === "attendance") {
    document.getElementById("attendancePage").classList.remove("hidden");
    pageTitle.textContent = "Attendance";
    renderAttendanceStudentPicker();
    renderAttendanceTable();
  } else if (effectivePage === "notices") {
    document.getElementById("noticesPage").classList.remove("hidden");
    pageTitle.textContent = "Notices";
  } else {
    document.getElementById("dashboardPage").classList.remove("hidden");
    pageTitle.textContent = "Dashboard";
  }

  var navLinks = document.querySelectorAll(".nav-link[data-page]");
  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("data-page") === effectivePage);
  });
}

function refreshPortalUI() {
  updateRoleBadge();
  updateTeacherStudentsPageVisibility();
  updateProfilePageVisibility();
  updateDummyData();
  updateDashboardRoleView();
  renderProfileCard();
  if (activeRole !== "teacher") {
    fillProfilePageForm();
    renderSocialLinks();
  }
  renderMarksStudentPicker();
  renderAttendanceStudentPicker();
  renderMarksTable();
  renderAttendanceTable();
  renderNotices();
  renderContentList();
  setupTeacherStudentSearch();
}

function setupNavigation() {
  document.querySelectorAll(".nav-link[data-page]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      showPage(link.getAttribute("data-page"));
    });
  });
}

function setupEventListeners() {
  document.getElementById("loginButton").addEventListener("click", attemptLogin);
  ["loginPasswordInput", "loginUserIdInput"].forEach(function (id) {
    document.getElementById(id).addEventListener("keydown", function (event) {
      if (event.key === "Enter") attemptLogin();
    });
  });
  document.getElementById("logoutButton").addEventListener("click", logoutUser);
  document.getElementById("profileImageInput").addEventListener("change", handleProfileImageChange);
  document.getElementById("removePhotoButton").addEventListener("click", resetProfileImageToDefault);
  document.getElementById("saveProfileButton").addEventListener("click", saveProfilePageData);
  document.getElementById("resetProfileButton").addEventListener("click", fillProfilePageForm);
  document.getElementById("saveMarksButton").addEventListener("click", saveMarksData);
  document.getElementById("saveAttendanceButton").addEventListener("click", saveAttendanceData);
  document.getElementById("addNoticeButton").addEventListener("click", addNotice);
  document.getElementById("addStudentForm").addEventListener("submit", addStudentToPortal);
  document.getElementById("teacherStudentProfileForm").addEventListener("submit", saveTeacherStudentProfile);
  document.getElementById("contentUploadForm").addEventListener("submit", uploadFacultyContent);
}

function restoreSessionState() {
  activeRole = localStorage.getItem(ROLE_STORAGE_KEY) === "teacher" ? "teacher" : "student";
  activeUserId = localStorage.getItem(ACTIVE_USER_ID_KEY) || "";
  activeStudentRoll = localStorage.getItem(ACTIVE_STUDENT_ROLL_KEY) || "";
  noticesData = portalData.notices || [];
  contentData = portalData.content || [];
}

document.addEventListener("DOMContentLoaded", function () {
  loadPortalData();
  restoreSessionState();
  setupNavigation();
  setupEventListeners();

  if (isLoggedIn() && activeUserId) {
    syncSessionDataFromCurrentStudent();
    refreshPortalUI();
    setPortalVisibility(true);
    showPage("dashboard");
  } else {
    setPortalVisibility(false);
  }
});
