const serviceRanges = {
  m1: {
    patients: "162",
    beds: "21",
    wait: "136",
    satisfaction: "116",
    notes: {
      patients: "1 сарын нийт",
      beds: "Хэвтэн нийт",
      wait: "Амбулаторийн үзлэг",
      satisfaction: "Ор хоног",
    },
    departments: [
      { group: "Хэвтэн", summary: "21 хүн | 116 ор хоног", units: [["Мэдрэл", 76, "#2f80ed"], ["Дотор", 10, "#1e9f76"], ["Уламжлал", 10, "#cf7b14"], ["Эмэгтэйчүүд", 5, "#d94b45"]] },
      { group: "Өдрийн эмчилгээ", summary: "5 хүн", units: [["Эмэгтэйчүүд", 100, "#1e9f76"]] },
      { group: "Амбулатори", summary: "136 үзлэг", units: [["Эмэгтэйчүүд", 59, "#cf7b14"], ["Мэдрэл", 41, "#2f80ed"], ["Дотор", 0, "#1e9f76"], ["Уламжлал", 0, "#d94b45"]] },
    ],
    quality: [
      ["Нийт хүн", "162", "Амбулатори 136, хэвтэн 21, өдрийн эмчилгээ 5."],
      ["Анхан/давтан", "131 / 5", "Амбулаторийн анхан 131, давтан 5."],
      ["Ор хоног", "116", "Дотор 14, Мэдрэл 83, Уламжлал 12, Эмэгтэйчүүд 7."],
    ],
  },
  m2: {
    patients: "53",
    beds: "6",
    wait: "47",
    satisfaction: "54",
    notes: {
      patients: "2 сарын нийт",
      beds: "Хэвтэн нийт",
      wait: "Амбулаторийн үзлэг",
      satisfaction: "Ор хоног",
    },
    departments: [
      { group: "Хэвтэн", summary: "6 хүн | 54 ор хоног", units: [["Эмэгтэйчүүд", 50, "#d94b45"], ["Мэдрэл", 33, "#2f80ed"], ["Дотор", 17, "#1e9f76"], ["Уламжлал", 0, "#cf7b14"]] },
      { group: "Өдрийн эмчилгээ", summary: "0 хүн", units: [["Бүртгэлгүй", 0, "#9aa6b8"]] },
      { group: "Амбулатори", summary: "47 үзлэг", units: [["Эмэгтэйчүүд", 68, "#cf7b14"], ["Мэдрэл", 32, "#2f80ed"], ["Дотор", 0, "#1e9f76"], ["Уламжлал", 0, "#d94b45"]] },
    ],
    quality: [
      ["Нийт хүн", "53", "Амбулатори 47, хэвтэн 6, өдрийн эмчилгээ 0."],
      ["Анхан/давтан", "47 / 0", "Амбулаторийн анхан 47, давтан 0."],
      ["Ор хоног", "54", "2 сарын хэвтэн эмчилгээний ор хоног."],
    ],
  },
  m3: {
    patients: "55",
    beds: "0",
    wait: "50",
    satisfaction: "0",
    notes: {
      patients: "3 сарын нийт",
      beds: "Хэвтэн нийт",
      wait: "Амбулаторийн үзлэг",
      satisfaction: "Ор хоног",
    },
    departments: [
      { group: "Хэвтэн", summary: "0 хүн | 0 ор хоног", units: [["Бүртгэлгүй", 0, "#9aa6b8"]] },
      { group: "Өдрийн эмчилгээ", summary: "5 хүн", units: [["Эмэгтэйчүүд", 100, "#1e9f76"]] },
      { group: "Амбулатори", summary: "50 үзлэг", units: [["Эмэгтэйчүүд", 100, "#cf7b14"], ["Мэдрэл", 0, "#2f80ed"], ["Дотор", 0, "#1e9f76"], ["Уламжлал", 0, "#d94b45"]] },
    ],
    quality: [
      ["Нийт хүн", "55", "Амбулатори 50, хэвтэн 0, өдрийн эмчилгээ 5."],
      ["Анхан/давтан", "50 / 0", "3 сарын амбулаторийн анхан 50, давтан 0."],
      ["Ор хоног", "0", "Хэвтэн эмчилгээний ор хоног бүртгэгдээгүй."],
    ],
  },
  m4: {
    patients: "101",
    beds: "0",
    wait: "101",
    satisfaction: "5",
    notes: {
      patients: "4 сарын нийт",
      beds: "Хэвтэн нийт",
      wait: "Амбулатори + УС үзлэг",
      satisfaction: "Ор хоног",
    },
    departments: [
      { group: "Хэвтэн", summary: "0 хүн | 5 ор хоног", units: [["Дүгнэлтээс хассан: Мэдрэл/Уламжлал", 0, "#9aa6b8"]] },
      { group: "Өдрийн эмчилгээ", summary: "0 хүн", units: [["Бүртгэлгүй", 0, "#9aa6b8"]] },
      { group: "Амбулатори", summary: "53 үзлэг + УС 48 хүн", units: [["Эмэгтэйчүүд", 52, "#cf7b14"], ["УС үзлэг", 48, "#2f80ed"], ["Дотор", 1, "#1e9f76"], ["Мэдрэл", 0, "#9aa6b8"], ["Уламжлал", 0, "#d94b45"]] },
    ],
    quality: [
      ["Нийт хүн", "101", "4 сарын амбулатори 53, урьдчилан сэргийлэх үзлэг 48, ор хоног 5."],
      ["Хассан тасаг", "2", "Мэдрэл, Уламжлалын чанарын шалгуурыг 4 сараас дүгнэлтэд оруулахгүй."],
      ["Ор хоног", "5", "4 сарын бөглөгдсөн ор хоног."],
    ],
  },
  q1: {
    patients: "270",
    beds: "27",
    wait: "233",
    satisfaction: "170",
    notes: {
      patients: "I улирлын нийт",
      beds: "Хэвтэн нийт",
      wait: "Амбулаторийн үзлэг",
      satisfaction: "Ор хоног",
    },
    departments: [
      { group: "Хэвтэн", summary: "27 хүн | 170 ор хоног", units: [["Мэдрэл", 67, "#2f80ed"], ["Эмэгтэйчүүд", 15, "#d94b45"], ["Уламжлал", 7, "#cf7b14"], ["Дотор", 7, "#1e9f76"]] },
      { group: "Өдрийн эмчилгээ", summary: "10 хүн", units: [["Эмэгтэйчүүд", 100, "#1e9f76"]] },
      { group: "Амбулатори", summary: "233 үзлэг", units: [["Эмэгтэйчүүд", 70, "#cf7b14"], ["Мэдрэл", 30, "#2f80ed"], ["Дотор", 0, "#1e9f76"], ["Уламжлал", 0, "#d94b45"]] },
    ],
    quality: [
      ["Нийт хүн", "270", "Амбулатори 233, хэвтэн 27, өдрийн эмчилгээ 10."],
      ["Анхан/давтан", "251 / 6", "Амбулаторийн анхан 251, давтан 6."],
      ["Ор хоног", "170", "1-3 сарын хэвтэн эмчилгээний ор хоног."],
    ],
  },
  ytd: {
    patients: "323",
    beds: "27",
    wait: "286",
    satisfaction: "175",
    notes: {
      patients: "1-4 сарын нийт",
      beds: "Хэвтэн нийт",
      wait: "Амбулаторийн үзлэг",
      satisfaction: "Ор хоног",
    },
    departments: [
      { group: "Хэвтэн", summary: "27 хүн | 175 ор хоног", units: [["Мэдрэл", 67, "#2f80ed"], ["Эмэгтэйчүүд", 15, "#d94b45"], ["Уламжлал", 11, "#cf7b14"], ["Дотор", 7, "#1e9f76"]] },
      { group: "Өдрийн эмчилгээ", summary: "10 хүн", units: [["Эмэгтэйчүүд", 100, "#1e9f76"]] },
      { group: "Амбулатори", summary: "286 үзлэг", units: [["Эмэгтэйчүүд", 75, "#cf7b14"], ["Мэдрэл", 25, "#2f80ed"], ["Дотор", 1, "#1e9f76"], ["Уламжлал", 0, "#d94b45"]] },
    ],
    quality: [
      ["Нийт хүн", "323", "Амбулатори 286, хэвтэн 27, өдрийн эмчилгээ 10."],
      ["Анхан/давтан", "259 / 27", "Амбулаторийн үзлэгийн анхан болон давтан дүн."],
      ["Ор хоног", "175", "Дотор 21, Мэдрэл 113, Уламжлал 17, Эмэгтэйчүүд 24."],
    ],
  },
};

const periodMonths = {
  m1: [1],
  m2: [2],
  m3: [3],
  m4: [4],
  m5: [5],
  m6: [6],
  m7: [7],
  m8: [8],
  m9: [9],
  m10: [10],
  m11: [11],
  m12: [12],
  q1: [1, 2, 3],
  q2: [4, 5, 6],
  q3: [7, 8, 9],
  q4: [10, 11, 12],
  allq: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
};

const periodLabels = {
  m1: "1 сар",
  m2: "2 сар",
  m3: "3 сар",
  m4: "4 сар",
  m5: "5 сар",
  m6: "6 сар",
  m7: "7 сар",
  m8: "8 сар",
  m9: "9 сар",
  m10: "10 сар",
  m11: "11 сар",
  m12: "12 сар",
  q1: "I улирал",
  q2: "II улирал",
  q3: "III улирал",
  q4: "IV улирал",
  allq: "Нийт улирал",
};

function makeEmptyServiceRange(month) {
  return {
    patients: "0",
    beds: "0",
    wait: "0",
    satisfaction: "0",
    notes: {
      patients: `${month} сарын нийт`,
      beds: "Хэвтэн нийт",
      wait: "Амбулаторийн үзлэг",
      satisfaction: "Ор хоног",
    },
    departments: [
      { group: "Хэвтэн", summary: "0 хүн | 0 ор хоног", units: [["Бүртгэл ороогүй", 0, "#9aa6b8"]] },
      { group: "Өдрийн эмчилгээ", summary: "0 хүн", units: [["Бүртгэл ороогүй", 0, "#9aa6b8"]] },
      { group: "Амбулатори", summary: "0 үзлэг", units: [["Бүртгэл ороогүй", 0, "#9aa6b8"]] },
    ],
    quality: [
      ["Нийт хүн", "0", `${month} сарын үйлчилгээний тоон бүртгэл ороогүй байна.`],
      ["Анхан/давтан", "0 / 0", "Амбулаторийн анхан болон давтан бүртгэл ороогүй байна."],
      ["Ор хоног", "0", "Ор хоног бүртгэгдээгүй байна."],
    ],
  };
}

for (let month = 5; month <= 12; month += 1) {
  serviceRanges[`m${month}`] = makeEmptyServiceRange(month);
}

serviceRanges.q2 = makeEmptyServiceRange("II улирал");
serviceRanges.q2.notes.patients = "4-6 сарын нийт";
serviceRanges.q2.quality[0][2] = "4-6 сарын үйлчилгээний тоон бүртгэл ороогүй байна.";
serviceRanges.q3 = makeEmptyServiceRange("III улирал");
serviceRanges.q3.notes.patients = "7-9 сарын нийт";
serviceRanges.q3.quality[0][2] = "7-9 сарын үйлчилгээний тоон бүртгэл ороогүй байна.";
serviceRanges.q4 = makeEmptyServiceRange("IV улирал");
serviceRanges.q4.notes.patients = "10-12 сарын нийт";
serviceRanges.q4.quality[0][2] = "10-12 сарын үйлчилгээний тоон бүртгэл ороогүй байна.";
serviceRanges.allq = {
  ...serviceRanges.ytd,
  notes: {
    ...serviceRanges.ytd.notes,
    patients: "I-IV улирлын нийт",
  },
  quality: [
    ["Нийт хүн", "323", "I-IV улирлын одоогоор бүртгэгдсэн нийт: амбулатори 286, хэвтэн 27, өдрийн эмчилгээ 10."],
    ["Ор хоног", "175", "I-IV улирлын одоогоор бүртгэгдсэн ор хоног."],
  ],
};

const generalIndicators = {
  m1: {
    first: 131,
    repeat: 5,
    male: 22,
    female: 114,
    ambulatory: 136,
    inpatient: 21,
    city: 12,
    rural: 9,
    dayCare: 5,
    bedDays: 116,
    bedTurnover: "0.81",
    ofa: "1.22%",
    usVisit: "-",
    ofaFormula: "(116 / 26 / 365) * 100",
    turnoverFormula: "21 / 26",
  },
  m2: {
    first: 47,
    repeat: 0,
    male: 5,
    female: 42,
    ambulatory: 47,
    inpatient: 6,
    city: 6,
    rural: 0,
    dayCare: 0,
    bedDays: 54,
    bedTurnover: "0.23",
    ofa: "0.57%",
    usVisit: "-",
    ofaFormula: "(54 / 26 / 365) * 100",
    turnoverFormula: "6 / 26",
  },
  m3: {
    first: 50,
    repeat: 0,
    male: 0,
    female: 50,
    ambulatory: 50,
    inpatient: 0,
    city: 0,
    rural: 0,
    dayCare: 5,
    bedDays: 0,
    bedTurnover: "0.00",
    ofa: "0.00%",
    usVisit: "2 байгууллага / 14 хүн",
    ofaFormula: "(0 / 26 / 365) * 100",
    turnoverFormula: "0 / 26",
  },
  m4: {
    first: 31,
    repeat: 22,
    male: 0,
    female: 53,
    ambulatory: 101,
    inpatient: 0,
    city: 0,
    rural: 0,
    dayCare: 0,
    bedDays: 5,
    bedTurnover: "0.00",
    ofa: "0.05%",
    usVisit: "48 хүн",
    ofaFormula: "(5 / 26 / 365) * 100",
    turnoverFormula: "0 / 26",
  },
  q1: {
    first: 228,
    repeat: 5,
    male: 27,
    female: 206,
    ambulatory: 233,
    inpatient: 27,
    city: 18,
    rural: 9,
    dayCare: 10,
    bedDays: 170,
    bedTurnover: "1.04",
    ofa: "1.79%",
    usVisit: "2 байгууллага / 14 хүн",
    ofaFormula: "(170 / 26 / 365) * 100",
    turnoverFormula: "27 / 26",
  },
  ytd: {
    first: 259,
    repeat: 27,
    male: 27,
    female: 259,
    ambulatory: 334,
    inpatient: 27,
    city: 18,
    rural: 9,
    dayCare: 10,
    bedDays: 175,
    bedTurnover: "1.04",
    ofa: "1.85%",
    usVisit: "2 байгууллага / 14 хүн + 4 сар 48 хүн",
    ofaFormula: "(175 / 26 / 365) * 100",
    turnoverFormula: "27 / 26",
  },
};

function makeEmptyGeneralIndicators(month) {
  return {
    first: 0,
    repeat: 0,
    male: 0,
    female: 0,
    ambulatory: 0,
    inpatient: 0,
    city: 0,
    rural: 0,
    dayCare: 0,
    bedDays: 0,
    bedTurnover: "0.00",
    ofa: "0.00%",
    usVisit: "-",
    ofaFormula: "(0 / 26 / 365) * 100",
    turnoverFormula: "0 / 26",
  };
}

for (let month = 5; month <= 12; month += 1) {
  generalIndicators[`m${month}`] = makeEmptyGeneralIndicators(month);
}

generalIndicators.q2 = makeEmptyGeneralIndicators("II улирал");
generalIndicators.q3 = makeEmptyGeneralIndicators("III улирал");
generalIndicators.q4 = makeEmptyGeneralIndicators("IV улирал");
generalIndicators.allq = { ...generalIndicators.ytd };

const satisfactionIndicators = {
  m1: {
    ambulatory: { score: 96, note: "Амбулатори I улирал: маш сайн 239, сайн 164, дунд 13, муу 2" },
    inpatient: { score: 92, note: "Хэвтэн I улирал: сэтгэл ханамжтай 24, дунд зэрэг 2, ханамжгүй 0" },
    preventive: null,
    staff: { score: 78, note: "Ажилчдын I улирлын 6 үзүүлэлтийн дундаж" },
  },
  m2: {
    ambulatory: { score: 96, note: "Амбулатори I улирал: маш сайн 239, сайн 164, дунд 13, муу 2" },
    inpatient: { score: 92, note: "Хэвтэн I улирал: сэтгэл ханамжтай 24, дунд зэрэг 2, ханамжгүй 0" },
    preventive: null,
    staff: { score: 78, note: "Ажилчдын I улирлын 6 үзүүлэлтийн дундаж" },
  },
  m3: {
    ambulatory: { score: 96, note: "Амбулатори I улирал: маш сайн 239, сайн 164, дунд 13, муу 2" },
    inpatient: { score: 92, note: "Хэвтэн I улирал: сэтгэл ханамжтай 24, дунд зэрэг 2, ханамжгүй 0" },
    preventive: null,
    staff: { score: 78, note: "Ажилчдын I улирлын 6 үзүүлэлтийн дундаж" },
  },
  q1: {
    ambulatory: { score: 96, note: "I улирал: (маш сайн + сайн) / нийт = 403 / 418" },
    inpatient: { score: 92, note: "I улирал: сэтгэл ханамжтай 24 / нийт 26" },
    preventive: null,
    staff: { score: 78, note: "I улирал: 62.39%, 83.3%, 89%, 78.6%, 73.6%, 83.3% дундаж" },
  },
};

["m4", "m5", "m6", "q2", "m7", "m8", "m9", "q3", "m10", "m11", "m12", "q4"].forEach((key) => {
  satisfactionIndicators[key] = {
    ambulatory: null,
    inpatient: null,
    preventive: null,
    staff: null,
  };
});
const preventiveSatisfactionApril = window.satisfactionSurvey?.preventive?.m4 || {
  score: 96,
  note:
    "4 сар: нийт 15 хүн, дундаж оноо 4.47/5; сайн ба маш сайн үнэлгээ 96%. Дүгнэлт: мэдээлэл бүрэн өгөгдсөн, харилцаа ба шуурхай байдал 100% сайн/маш сайн.",
};
satisfactionIndicators.m4.preventive = preventiveSatisfactionApril;
satisfactionIndicators.q2.preventive = satisfactionIndicators.m4.preventive;
satisfactionIndicators.allq = { ...satisfactionIndicators.q1, preventive: satisfactionIndicators.m4.preventive };

const qualityDataset = window.qualityDataset || [];
qualityDataset.push({
  department: "Сэтгэл ханамж",
  criteria: [
    {
      section: "Сэтгэл ханамжийн судалгаа",
      name: "Урьдчилан сэргийлэх үзлэгийн сэтгэл ханамжийн судалгааны дүн",
      months: { 4: preventiveSatisfactionApril.score },
    },
  ],
});
const excludedFromApril = new Set(["Мэдрэл", "Уламжлал"]);
const qualityEditsKey = "hospitalQualityKpiEdits";
const dashboardVersionUrl = "dashboard-version.js";
const departmentList = document.querySelector("#departmentList");
const qualityList = document.querySelector("#qualityList");
const chips = document.querySelectorAll(".chip");
const criteriaGraphList = document.querySelector("#criteriaGraphList");
const refreshStatus = document.querySelector("[data-refresh-status]");
const generalStats = document.querySelector("#generalStats");
const formulaStats = document.querySelector("#formulaStats");
const satisfactionQuality = document.querySelector("#satisfactionQuality");
let activeRange = "m1";
let qualityEdits = {};
let lastEditAt = 0;
let currentDashboardVersion = null;

try {
  qualityEdits = JSON.parse(localStorage.getItem(qualityEditsKey) || "{}");
} catch {
  qualityEdits = {};
}

function makeEditKey(department, name, month) {
  return `${department}::${name}::${month}`;
}

function applyStoredEdits() {
  qualityDataset.forEach((department) => {
    department.criteria.forEach((criterion) => {
      Object.entries(qualityEdits).forEach(([key, value]) => {
        if (key.startsWith(`${department.department}::${criterion.name}::`)) {
          const month = key.split("::").pop();
          criterion.months[month] = value;
        }
      });
    });
  });
}

function saveEdit(department, name, month, value) {
  lastEditAt = Date.now();
  const key = makeEditKey(department, name, month);
  qualityEdits[key] = value;
  localStorage.setItem(qualityEditsKey, JSON.stringify(qualityEdits));
  const item = qualityDataset.find((entry) => entry.department === department);
  const criterion = item?.criteria.find((entry) => entry.name === name);
  if (criterion) criterion.months[String(month)] = value;
}

function isExcludedMonth(department, month) {
  return excludedFromApril.has(department) && month >= 4;
}

function renderDepartments(departments) {
  departmentList.innerHTML = departments
    .map(
      ({ group, summary, units }) => `
        <div class="dept-group">
          <div class="dept-group-title">
            <strong>${group}</strong>
            <span>${summary}</span>
          </div>
          ${units
            .map(
              ([name, value, color]) => `
                <div class="dept-row">
                  <div class="dept-meta">
                    <span>${name}</span>
                    <strong>${value}%</strong>
                  </div>
                  <div class="bar" style="--value:${value}; --bar-color:${color}">
                    <span></span>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      `
    )
    .join("");
}

function renderQuality(metrics, qualityStats) {
  const linked = [
    ["Эрсдэл/тохиолдол", `${qualityStats.riskTotal}`, "Тохиолдол, эрсдэл, гомдол, алдаа зөрчлийн мөрүүдийн нийлбэр."],
  ];

  qualityList.innerHTML = metrics
    .filter(([name]) => name !== "Анхан/давтан")
    .concat(linked)
    .map(
      ([name, value, note]) => `
        <li>
          <span>${name}</span>
          <strong>${value}</strong>
          <small>${note}</small>
        </li>
      `
    )
    .join("");
}

function renderGeneralIndicators(rangeKey) {
  const data = generalIndicators[rangeKey];
  if (!data) return;

  generalStats.innerHTML = [
    ["Анхан", data.first, "Амбулаторийн анхны үзлэг"],
    ["Давтан", data.repeat, "Амбулаторийн давтан үзлэг"],
    ["Эр", data.male, "Эрэгтэй үйлчлүүлэгч"],
    ["Эм", data.female, "Эмэгтэй үйлчлүүлэгч"],
    ["Нийт амбулатори", data.ambulatory, "Амбулаторийн нийт үзлэг"],
    ["Хэвтэн", data.inpatient, "Хэвтэн эмчлүүлэгч"],
    ["Хот", data.city, "Хотын хэвтэн бүртгэл"],
    ["Хөдөө", data.rural, "Хөдөөгийн хэвтэн бүртгэл"],
    ["Өдрийн эмчилгээ", data.dayCare, "Өдрийн эмчилгээний тоо"],
    ["Ор хоног", data.bedDays, "Хэвтэн эмчилгээний ор хоног"],
    ["УС үзлэг", data.usVisit, "Урьдчилан сэргийлэх үзлэг"],
  ]
    .map(
      ([label, value, note]) => `
        <div class="overview-stat">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${note}</small>
        </div>
      `
    )
    .join("");

  formulaStats.innerHTML = [
    ["ОФА %", data.ofa, `ОФА = Ор хоног / 26 / 365 * 100`, data.ofaFormula],
    ["Орны эргэлт", data.bedTurnover, "Орны эргэлт = Хэвтэн нийт / 26", data.turnoverFormula],
  ]
    .map(
      ([label, value, note, formula]) => `
        <div class="formula-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${note}</small>
          <code>${formula}</code>
        </div>
      `
    )
    .join("");
}

function renderSatisfactionIndicators(rangeKey) {
  const data = satisfactionIndicators[rangeKey] || {};
  const items = [
    ["Амбулатори", data.ambulatory, "Амбулаторийн үйлчлүүлэгчийн сэтгэл ханамж"],
    ["Хэвтэн", data.inpatient, "Хэвтэн эмчлүүлэгчийн сэтгэл ханамж"],
    ["Урьдчилан сэргийлэх", data.preventive, "УС үзлэгийн сэтгэл ханамж"],
    ["Ажилчид", data.staff, "Ажилчдын сэтгэл ханамж"],
  ];

  satisfactionQuality.innerHTML = `
    <div class="satisfaction-title">
      <span>Сэтгэл ханамжийн үзүүлэлт</span>
      <span>${periodLabels[rangeKey] || ""}</span>
    </div>
    <div class="satisfaction-grid">
      ${items
        .map(([label, value, fallback]) => {
          const score = value?.score ?? "—";
          const note = value?.note ?? `${fallback}: бүртгэл ороогүй`;
          const barValue = typeof value?.score === "number" ? value.score : 0;
          return `
            <div class="satisfaction-card">
              <strong>${label}</strong>
              <b>${typeof score === "number" ? `${score}%` : score}</b>
              <div class="bar" style="--value:${barValue}; --bar-color:${barValue ? "#1e9f76" : "#9aa6b8"}">
                <span></span>
              </div>
              <small>${note}</small>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function normalizeValue(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "string" && value.trim() === "-") return 0;
  if (typeof value === "number") return value;
  const parsed = Number(String(value).replace("%", "").trim());
  return Number.isFinite(parsed) ? parsed : String(value).trim();
}

function isFilled(value) {
  return value !== null && value !== undefined && value !== "";
}

function isRiskCriterion(name) {
  return /тохиолдол|эрсдэл|алдаа|зөрчил|нас баралт|гомдол|онош зөрсөн|халдвар/i.test(name);
}

function isPercentCriterion(name) {
  return /хувь|мөрдөлт|хяналт|стандарт/i.test(name);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getSelectedRows(departmentName) {
  if (departmentName === "all") {
    return qualityDataset.flatMap((department) =>
      department.criteria.map((criterion) => ({ ...criterion, department: department.department }))
    );
  }

  const department = qualityDataset.find((item) => item.department === departmentName);
  return (department?.criteria || []).map((criterion) => ({ ...criterion, department: departmentName }));
}

function getCriterionTotal(row, months) {
  return months
    .filter((month) => !isExcludedMonth(row.department, month))
    .map((month) => normalizeValue(row.months?.[String(month)] ?? null))
    .filter((value) => typeof value === "number")
    .reduce((sum, value) => sum + value, 0);
}

function getCriterionFilledCount(row, months) {
  return months
    .filter((month) => !isExcludedMonth(row.department, month))
    .filter((month) => isFilled(row.months?.[String(month)] ?? null)).length;
}

const ethicsBundleNames = [
  "Үйлчлүүлэгчээс ирсэн гомдол санал",
  "Хамт олноос ирсэн гомдол санал",
  "Сэтгэл ханамжийн судалгааны дүн",
];
const hiddenMergedCriteriaNames = new Set(["Тохиолдол мэдээлсэн байдал"]);
const mergedCriterionDisplayNames = {
  "Тохиолдол мэдээлсэн байдал": "Тохиолдол, эрсдэл мэдээлсэн байдал",
};

function isEthicsBundleCriterion(name) {
  return ethicsBundleNames.includes(name);
}

function getCleanSectionName(row) {
  return row.section && !row.section.includes("?") ? row.section : "Тусламж үйлчилгээ";
}

function getDisplayCriterionName(name) {
  return mergedCriterionDisplayNames[name] || name;
}

function buildNamedCriteriaBundle(rows, months, names, title, section) {
  const items = names
    .map((name) => {
      const matchingRows = rows.filter((row) => row.name === name);
      const values = matchingRows.flatMap((row) =>
        months
          .filter((month) => !isExcludedMonth(row.department, month))
          .map((month) => normalizeValue(row.months?.[String(month)] ?? null))
          .filter((value) => typeof value === "number")
      );
      const filled = matchingRows.reduce((sum, row) => sum + getCriterionFilledCount(row, months), 0);
      const isPercent = isPercentCriterion(name);
      const value = isPercent
        ? values.length
          ? Math.round(
              values.reduce((sum, item) => sum + (item <= 1 ? item * 100 : item), 0) / values.length
            )
          : 0
        : values.reduce((sum, item) => sum + item, 0);

      return {
        department: name,
        value,
        filled,
        isPercent,
      };
    })
    .filter((item) => item.filled > 0 || item.value > 0);

  if (!items.length) return null;

  return {
    name: title,
    section,
    departments: items,
    total: items.reduce((sum, item) => sum + (item.isPercent ? 0 : item.value), 0),
    filled: items.reduce((sum, item) => sum + item.filled, 0),
    count: items.length,
    isPercent: false,
    customSummary: `${items.length} үзүүлэлт`,
  };
}

function buildEthicsBundle(rows, months) {
  return buildNamedCriteriaBundle(
    rows,
    months,
    ethicsBundleNames,
    "Ёс зүйн гомдол, санал, сэтгэл ханамж",
    "Ёс зүйн алдаа дутагдал"
  );
}

function getDuplicateNamesBySection(rows, section) {
  const counts = new Map();
  rows
    .filter((row) => getCleanSectionName(row) === section)
    .forEach((row) => counts.set(row.name, (counts.get(row.name) || 0) + 1));
  return Array.from(counts.entries())
    .filter(([, count]) => count > 1)
    .map(([name]) => name)
    .filter((name) => !isEthicsBundleCriterion(name) && !hiddenMergedCriteriaNames.has(name));
}

function buildSectionDuplicateBundles(rows, months) {
  return [
    {
      section: "Тусламж үйлчилгээ",
      title: "Тусламж үйлчилгээний давхардсан шалгуур",
    },
    {
      section: "Сургалт, судалгаа",
      title: "Сургалт, судалгааны давхардсан шалгуур",
    },
  ]
    .map((config) => {
      const names = getDuplicateNamesBySection(rows, config.section);
      return buildNamedCriteriaBundle(rows, months, names, config.title, config.section);
    })
    .filter(Boolean);
}

function buildMergedCriteria(rows, months) {
  const groups = new Map();
  const bundledNames = new Set([
    ...ethicsBundleNames,
    ...getDuplicateNamesBySection(rows, "Тусламж үйлчилгээ"),
    ...getDuplicateNamesBySection(rows, "Сургалт, судалгаа"),
  ]);

  rows.forEach((row) => {
    if (hiddenMergedCriteriaNames.has(row.name)) return;
    if (bundledNames.has(row.name)) return;

    const includedMonths = months.filter((month) => !isExcludedMonth(row.department, month));
    if (!includedMonths.length) return;

    const filledCount = getCriterionFilledCount(row, months);
    const valueTotal = getCriterionTotal(row, months);
    if (!filledCount && valueTotal === 0) return;

    const existing = groups.get(row.name) || {
      name: row.name,
      section: row.section && !row.section.includes("?") ? row.section : "Тусламж үйлчилгээ",
      departments: [],
      total: 0,
      filled: 0,
      count: 0,
      isPercent: isPercentCriterion(row.name),
    };

    existing.departments.push({
      department: row.department,
      value: valueTotal,
      filled: filledCount,
    });
    existing.total += valueTotal;
    existing.filled += filledCount;
    existing.count += 1;
    groups.set(row.name, existing);
  });

  const bundledCriteria = [buildEthicsBundle(rows, months), ...buildSectionDuplicateBundles(rows, months)].filter(Boolean);
  const merged = Array.from(groups.values())
    .filter((group) => group.count > 1)
    .sort((a, b) => b.count - a.count || b.filled - a.filled)
    .slice(0, Math.max(10 - bundledCriteria.length, 0));

  return [...bundledCriteria, ...merged];
}

function renderMergedCriteriaCharts(stats) {
  const merged = buildMergedCriteria(stats.rows, stats.months);
  if (!merged.length) {
    mergedCriteriaCharts.innerHTML = `
      <div class="merged-empty">
        <strong>Давхцсан бөглөгдсөн шалгуур алга</strong>
        <small>Ижил шалгуур олон тасагт бөглөгдвөл энд нэгдсэн график болж гарна.</small>
      </div>
    `;
    return;
  }

  mergedCriteriaCharts.innerHTML = merged
    .map((group) => {
      const denominator = group.isPercent
        ? Math.max(...group.departments.map((item) => item.value), 1)
        : group.customSummary
        ? Math.max(...group.departments.map((item) => item.value), 1)
        : Math.max(group.total, 1);
      const sortedDepartments = group.departments
        .slice()
        .sort((a, b) => b.value - a.value || b.filled - a.filled);
      const summaryValue = group.customSummary
        ? group.customSummary
        : group.isPercent
        ? `${Math.round(group.total / Math.max(group.departments.length, 1))}% дундаж`
        : `${group.total} нийт`;

      return `
        <article class="merged-chart-card">
          <header>
            <div>
              <strong>${escapeHtml(group.name)}</strong>
              <small>${escapeHtml(group.section)} | ${group.customSummary ? "багц үзүүлэлт" : `${group.count} тасаг/алба`}</small>
            </div>
            <span class="pill">${summaryValue}</span>
          </header>
          <div class="merged-bars">
            ${sortedDepartments
              .map((item) => {
                const itemIsPercent = item.isPercent ?? group.isPercent;
                const percent = group.isPercent
                  ? Math.min(Math.round((item.value / denominator) * 100), 100)
                  : Math.round((item.value / denominator) * 100);
                const shownValue = itemIsPercent ? `${item.value}%` : item.value;
                return `
                  <div class="merged-row">
                    <div class="merged-meta">
                      <span>${escapeHtml(item.department)}</span>
                      <strong>${shownValue} · ${percent}%</strong>
                    </div>
                    <div class="bar" style="--value:${percent}; --bar-color:#2f80ed">
                      <span></span>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function getCriterionMonthValues(row, months) {
  const isPercent = isPercentCriterion(row.name);
  return months
    .filter((month) => !isExcludedMonth(row.department, month))
    .map((month) => {
      const raw = row.months?.[String(month)] ?? null;
      if (typeof raw === "string" && raw.trim() === "-") return null;
      const normalized = normalizeValue(raw);
      if (!isFilled(raw) || typeof normalized !== "number") return null;
      const value = isPercent && normalized <= 1 ? Math.round(normalized * 100) : normalized;
      return {
        month,
        value,
        shown: isPercent ? `${value}%` : value,
      };
    })
    .filter(Boolean);
}

function getCriterionMonthValueMap(row, months) {
  const values = new Map();
  getCriterionMonthValues(row, months).forEach((item) => values.set(item.month, item));
  return values;
}

function renderCriteriaValueGraphs(stats) {
  const grouped = new Map();
  const combinedRows = new Map();

  stats.rows.forEach((row) => {
    const monthValues = getCriterionMonthValues(row, stats.months);
    if (!monthValues.length) return;
    const section = getCleanSectionName(row);
    const displayName = getDisplayCriterionName(row.name);
    const rowKey = `${section}::${row.department}::${displayName}`;
    const existing = combinedRows.get(rowKey);

    if (existing) {
      monthValues.forEach((item) => {
        const current = existing.monthValueMap.get(item.month);
        const value = current ? (Number(current.value) || 0) + (Number(item.value) || 0) : item.value;
        existing.monthValueMap.set(item.month, {
          month: item.month,
          value,
          shown: isPercentCriterion(displayName) ? `${value}%` : value,
        });
      });
      existing.monthValues = Array.from(existing.monthValueMap.values()).sort((a, b) => a.month - b.month);
      return;
    }

    combinedRows.set(rowKey, {
      ...row,
      name: displayName,
      monthValues,
      monthValueMap: getCriterionMonthValueMap(row, stats.months),
    });
  });

  Array.from(combinedRows.values()).forEach((row) => {
    const section = getCleanSectionName(row);
    if (!grouped.has(section)) grouped.set(section, []);
    grouped.get(section).push(row);
  });

  const sections = Array.from(grouped, ([section, rows]) => ({ section, rows })).sort((a, b) =>
    a.section.localeCompare(b.section, "mn")
  );

  if (!sections.length) {
    criteriaGraphList.innerHTML = `
      <div class="merged-empty">
        <strong>Тоон утгатай шалгуур алга</strong>
        <small>Сонгосон хугацаанд бөглөгдсөн тоон утга байхгүй байна.</small>
      </div>
    `;
    return;
  }

  criteriaGraphList.innerHTML = sections
    .map(
      (section) => `
        <section class="criteria-graph-section">
          <header>
            <h4>${escapeHtml(section.section)}</h4>
            <span>${section.rows.length} үзүүлэлт</span>
          </header>
          <div class="criteria-table-wrap">
            <table class="criteria-month-table">
              <thead>
                <tr>
                  <th>Тасаг/алба</th>
                  <th>Шалгуур</th>
                  ${stats.months.map((month) => `<th>${month} сар</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${section.rows
                  .map((row) => {
                    const maxValue = Math.max(...row.monthValues.map((item) => Math.abs(Number(item.value) || 0)), 1);
                    return `
                      <tr>
                        <td>${escapeHtml(row.department)}</td>
                        <td>${escapeHtml(row.name)}</td>
                        ${stats.months
                          .map((month) => {
                            const item = row.monthValueMap.get(month);
                            if (!item) return `<td class="empty-month-cell">-</td>`;
                            const percent = Math.min(Math.round(((Number(item.value) || 0) / maxValue) * 100), 100);
                            return `
                              <td>
                                <div class="table-cell-bar">
                                  <strong>${escapeHtml(item.shown)}</strong>
                                  <div class="bar" style="--value:${percent}; --bar-color:#1e9f76">
                                    <span></span>
                                  </div>
                                </div>
                              </td>
                            `;
                          })
                          .join("")}
                      </tr>
                    `;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      `
    )
    .join("");
}

function summarizeQuality(departmentName, rangeKey) {
  const months = periodMonths[rangeKey];
  const rows = getSelectedRows(departmentName);
  const sections = new Map();
  let possible = 0;
  let filled = 0;
  let riskTotal = 0;
  let countTotal = 0;
  const percentValues = [];
  const activeRows = [];

  rows.forEach((row) => {
    const sectionName = row.section && !row.section.includes("?") ? row.section : "Тусламж үйлчилгээ";
    const section = sections.get(sectionName) || { name: sectionName, possible: 0, filled: 0, risk: 0, active: 0 };
    const includedMonths = months.filter((month) => !isExcludedMonth(row.department, month));
    const values = includedMonths.map((month) => row.months?.[String(month)] ?? null);
    const filledValues = values.filter(isFilled);
    const normalizedValues = filledValues.map(normalizeValue);
    const numericValues = normalizedValues.filter((value) => typeof value === "number");

    possible += includedMonths.length;
    filled += filledValues.length;
    section.possible += includedMonths.length;
    section.filled += filledValues.length;

    if (filledValues.length) {
      section.active += 1;
      activeRows.push({ ...row, section: sectionName, values, months: includedMonths });
    }

    if (isRiskCriterion(row.name)) {
      const risk = numericValues.reduce((sum, value) => sum + value, 0);
      riskTotal += risk;
      section.risk += risk;
    } else if (isPercentCriterion(row.name)) {
      numericValues.forEach((value) => percentValues.push(value <= 1 ? value * 100 : value));
    } else {
      countTotal += numericValues.reduce((sum, value) => sum + value, 0);
    }

    sections.set(sectionName, section);
  });

  const completion = possible ? Math.round((filled / possible) * 100) : 0;
  const averagePercent = percentValues.length
    ? Math.round(percentValues.reduce((sum, value) => sum + value, 0) / percentValues.length)
    : null;

  return {
    months,
    rows,
    activeRows,
    sections: Array.from(sections.values()).sort((a, b) => b.filled - a.filled),
    possible,
    filled,
    completion,
    averagePercent,
    riskTotal,
    countTotal,
  };
}

function renderQualityExplorer() {
  const stats = summarizeQuality("all", activeRange);

  renderCriteriaValueGraphs(stats);
  return stats;
}

function setRange(rangeKey) {
  const data = serviceRanges[rangeKey];
  activeRange = rangeKey;
  document.querySelectorAll('[data-kpi="patients"]').forEach((item) => { item.textContent = data.patients; });
  document.querySelectorAll('[data-kpi="beds"]').forEach((item) => { item.textContent = data.beds; });
  document.querySelectorAll('[data-kpi="wait"]').forEach((item) => { item.textContent = data.wait; });
  document.querySelectorAll('[data-kpi="satisfaction"]').forEach((item) => { item.textContent = data.satisfaction; });
  document.querySelectorAll('[data-kpi-note="patients"]').forEach((item) => { item.textContent = data.notes.patients; });
  document.querySelectorAll('[data-kpi-note="beds"]').forEach((item) => { item.textContent = data.notes.beds; });
  document.querySelectorAll('[data-kpi-note="wait"]').forEach((item) => { item.textContent = data.notes.wait; });
  document.querySelectorAll('[data-kpi-note="satisfaction"]').forEach((item) => { item.textContent = data.notes.satisfaction; });
  renderDepartments(data.departments);
  renderGeneralIndicators(rangeKey);
  const qualityStats = renderQualityExplorer();
  document.querySelectorAll("[data-quality-completion]").forEach((item) => { item.textContent = `${qualityStats.completion}%`; });
  renderQuality(data.quality, qualityStats);
  renderSatisfactionIndicators(rangeKey);

  chips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.range === rangeKey);
  });
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => setRange(chip.dataset.range));
});

function checkDashboardVersion() {
  const focusedElement = document.activeElement;
  const isEditing = focusedElement?.matches?.("input, select, textarea");
  const recentlyEdited = Date.now() - lastEditAt < 10000;
  if (isEditing || recentlyEdited) {
    if (refreshStatus) refreshStatus.textContent = "Засвар дуусахыг хүлээж байна";
    return;
  }

  const previousVersion = window.dashboardVersion?.version || null;
  const script = document.createElement("script");
  script.src = `${dashboardVersionUrl}?t=${Date.now()}`;
  script.onload = () => {
    const version = window.dashboardVersion;
    script.remove();
    if (!version?.version) return;
    if (!currentDashboardVersion) {
      currentDashboardVersion = previousVersion || version.version;
      if (refreshStatus) refreshStatus.textContent = "Excel өөрчлөлт хүлээж байна";
      return;
    }
    if (version.version && version.version !== currentDashboardVersion) {
      if (refreshStatus) refreshStatus.textContent = "Excel өөрчлөгдсөн, шинэчилж байна";
      window.location.reload();
    } else if (refreshStatus) {
      refreshStatus.textContent = "Excel өөрчлөлт хүлээж байна";
    }
  };
  script.onerror = () => {
    script.remove();
    if (refreshStatus) refreshStatus.textContent = "Автомат шалгалт идэвхтэй";
  };
  document.head.appendChild(script);
}

applyStoredEdits();
setRange("m1");
checkDashboardVersion();
setInterval(checkDashboardVersion, 5000);
