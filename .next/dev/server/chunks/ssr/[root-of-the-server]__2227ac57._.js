module.exports = [
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/lib/mock-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// 联系人类型 - 适用于服务行业（技师、美容师、健身教练等）
__turbopack_context__.s([
    "getDaysSinceLastContact",
    ()=>getDaysSinceLastContact,
    "getDaysUntilBirthday",
    ()=>getDaysUntilBirthday,
    "getDaysUntilNextContact",
    ()=>getDaysUntilNextContact,
    "mockCommunications",
    ()=>mockCommunications,
    "mockContacts",
    ()=>mockContacts,
    "mockRecords",
    ()=>mockRecords,
    "mockReminders",
    ()=>mockReminders,
    "mockTags",
    ()=>mockTags,
    "mockTasks",
    ()=>mockTasks
]);
const mockContacts = [
    {
        id: "1",
        name: "王总",
        phone: "13800138001",
        wechat: "wang_vip",
        level: "S",
        tags: [
            "VIP",
            "常客"
        ],
        notes: "每周都来，非常熟悉",
        birthday: "1975-03-15",
        serviceFrequency: 7,
        lastService: "2025-01-28",
        lastServiceProject: "全身按摩",
        lastContactSummary: "上次服务很满意，聊到孩子高考成绩出来了，很理想",
        servicePreferences: "喜欢重手法，肩颈和腰部重点",
        taboos: "腰部有旧伤，不能太用力",
        chatTopics: "喜欢聊工作和孩子，不喜欢聊私事",
        serviceHabits: "喜欢安静，服务时不要过多聊天",
        preferences: "喜欢按摩精油，偏好薰衣草味",
        familyInfo: "儿子今年高考，成绩理想",
        createdAt: "2024-06-15",
        isFavorite: true
    },
    {
        id: "2",
        name: "李姐",
        phone: "13900139002",
        wechat: "li_regular",
        level: "A",
        tags: [
            "常客",
            "转介绍"
        ],
        notes: "每月来2-3次，人很好",
        serviceFrequency: 14,
        lastService: "2025-01-20",
        lastServiceProject: "足疗+肩颈",
        lastContactSummary: "上次聊到工作压力大，肩颈特别酸",
        servicePreferences: "中等力度，足疗和肩颈是重点",
        chatTopics: "喜欢聊生活、美食、旅游",
        preferences: "喜欢聊天，服务时可以多交流",
        createdAt: "2024-08-20",
        isFavorite: true
    },
    {
        id: "3",
        name: "张哥",
        phone: "13700137003",
        level: "B",
        tags: [
            "偶尔来"
        ],
        birthday: "1985-07-22",
        serviceFrequency: 30,
        lastService: "2025-01-10",
        lastServiceProject: "全身按摩",
        lastContactSummary: "上次来是朋友介绍，体验不错",
        servicePreferences: "喜欢轻手法，比较怕疼",
        chatTopics: "比较内向，不太爱聊天",
        serviceHabits: "喜欢安静，专注享受服务",
        createdAt: "2024-10-10",
        isFavorite: false
    },
    {
        id: "4",
        name: "赵姐",
        phone: "13600136004",
        level: "B",
        tags: [
            "新客"
        ],
        notes: "第一次来，需要记录偏好",
        serviceFrequency: 30,
        lastService: "2024-12-25",
        lastServiceProject: "首次体验",
        lastContactSummary: "初次服务，了解了基本需求",
        servicePreferences: "待观察",
        createdAt: "2024-11-05",
        isFavorite: false
    },
    {
        id: "5",
        name: "孙总",
        phone: "13500135005",
        wechat: "sun_new",
        level: "C",
        tags: [
            "新客"
        ],
        birthday: "1988-12-01",
        serviceFrequency: 60,
        lastService: "2025-01-30",
        lastServiceProject: "足疗",
        lastContactSummary: "第一次来，体验不错，可能会再来",
        servicePreferences: "喜欢足疗，力度适中",
        createdAt: "2024-12-01",
        isFavorite: false
    }
];
const mockTasks = [
    {
        id: "1",
        title: "给王总送按摩精油",
        description: "答应下次送薰衣草味的按摩精油",
        contactId: "1",
        contactName: "王总",
        dueDate: "2025-02-01",
        dueTime: "18:00",
        type: "promise",
        priority: "high",
        isCompleted: false,
        isRepeating: false,
        sourceRecordId: "1",
        createdAt: "2025-01-28"
    },
    {
        id: "2",
        title: "今日预约：李姐 14:00",
        description: "足疗+肩颈，记得她最近肩颈特别酸",
        contactId: "2",
        contactName: "李姐",
        dueDate: "2025-02-04",
        dueTime: "14:00",
        type: "appointment",
        priority: "high",
        isCompleted: false,
        isRepeating: false,
        createdAt: "2025-01-20"
    },
    {
        id: "3",
        title: "张哥生日祝福",
        contactId: "3",
        contactName: "张哥",
        dueDate: "2025-07-22",
        type: "birthday",
        priority: "medium",
        isCompleted: false,
        isRepeating: true,
        repeatPattern: "yearly",
        createdAt: "2025-01-01"
    },
    {
        id: "4",
        title: "关怀：询问李姐肩颈情况",
        description: "上次她说肩颈特别酸，这次可以主动询问",
        contactId: "2",
        contactName: "李姐",
        dueDate: "2025-02-04",
        type: "care",
        priority: "medium",
        isCompleted: false,
        isRepeating: false,
        createdAt: "2025-01-20"
    },
    {
        id: "5",
        title: "赵姐长时间未到店提醒",
        description: "已经30天没来了，可以适当关怀",
        contactId: "4",
        contactName: "赵姐",
        dueDate: "2025-01-25",
        type: "care",
        priority: "low",
        isCompleted: false,
        isRepeating: false,
        createdAt: "2024-12-25"
    },
    {
        id: "6",
        title: "给李姐准备肩颈舒缓精油",
        description: "上次服务时答应今天带给她",
        contactId: "2",
        contactName: "李姐",
        dueDate: new Date().toISOString().split("T")[0],
        dueTime: "14:00",
        type: "promise",
        priority: "high",
        isCompleted: false,
        isRepeating: false,
        createdAt: "2025-12-01"
    },
    {
        id: "7",
        title: "关怀：询问王总腰部情况",
        description: "上次他说腰部不舒服，今天可以主动询问",
        contactId: "1",
        contactName: "王总",
        dueDate: new Date().toISOString().split("T")[0],
        type: "care",
        priority: "medium",
        isCompleted: false,
        isRepeating: false,
        createdAt: "2025-12-01"
    }
];
const mockRecords = [
    {
        id: "1",
        contactId: "1",
        contactName: "王总",
        type: "service",
        content: "今天给王总做了全身按摩，重点按了肩颈和腰部。服务过程中聊到孩子高考成绩出来了，很理想，他很开心。他说最近工作压力大，腰部有点不舒服，我帮他重点按了腰部，他感觉很舒服。",
        summary: "全身按摩，聊到孩子高考成绩理想",
        date: "2025-01-28",
        serviceProject: "全身按摩",
        duration: 90,
        promises: [
            "下次送薰衣草味的按摩精油"
        ],
        importantInfo: [
            "孩子高考成绩出来了，很理想"
        ],
        healthNotes: "腰部有旧伤，最近工作压力大，腰部不舒服",
        nextService: {
            date: "2025-02-04",
            action: "记得带按摩精油，询问腰部情况"
        },
        createdAt: "2025-01-28"
    },
    {
        id: "2",
        contactId: "2",
        contactName: "李姐",
        type: "service",
        content: "今天给李姐做了足疗和肩颈按摩。她最近工作压力特别大，肩颈特别酸，我帮她重点按了肩颈，她感觉很舒服。聊到最近工作忙，没时间好好休息，我建议她可以多来放松一下。",
        summary: "足疗+肩颈，肩颈特别酸",
        date: "2025-01-20",
        serviceProject: "足疗+肩颈",
        duration: 60,
        healthNotes: "最近工作压力大，肩颈特别酸",
        nextService: {
            date: "2025-02-04",
            action: "主动询问肩颈情况，可以推荐一些缓解方法"
        },
        createdAt: "2025-01-20"
    },
    {
        id: "3",
        contactId: "3",
        contactName: "张哥",
        type: "service",
        content: "今天给张哥做了全身按摩，他比较内向，不太爱聊天，我就专注服务。他喜欢轻手法，比较怕疼，我调整了力度，他感觉很舒服。服务结束后他说下次还会来。",
        summary: "全身按摩，喜欢轻手法",
        date: "2025-01-10",
        serviceProject: "全身按摩",
        duration: 60,
        createdAt: "2025-01-10"
    }
];
const mockReminders = mockTasks;
const mockCommunications = mockRecords;
const mockTags = [
    {
        id: "1",
        name: "VIP",
        color: "bg-amber-100 text-amber-700",
        count: 1
    },
    {
        id: "2",
        name: "常客",
        color: "bg-blue-100 text-blue-700",
        count: 2
    },
    {
        id: "3",
        name: "转介绍",
        color: "bg-green-100 text-green-700",
        count: 1
    },
    {
        id: "4",
        name: "新客",
        color: "bg-purple-100 text-purple-700",
        count: 2
    },
    {
        id: "5",
        name: "偶尔来",
        color: "bg-slate-100 text-slate-700",
        count: 1
    },
    {
        id: "6",
        name: "喜欢聊天",
        color: "bg-pink-100 text-pink-700",
        count: 1
    },
    {
        id: "7",
        name: "喜欢安静",
        color: "bg-teal-100 text-teal-700",
        count: 2
    },
    {
        id: "8",
        name: "有禁忌",
        color: "bg-red-100 text-red-700",
        count: 1
    }
];
function getDaysUntilNextContact(contact) {
    const lastService = contact.lastService || contact.lastContact;
    const frequency = contact.serviceFrequency || contact.contactFrequency || 30;
    if (!lastService) return 0;
    const lastDate = new Date(lastService);
    const nextDate = new Date(lastDate);
    nextDate.setDate(nextDate.getDate() + frequency);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = nextDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
function getDaysUntilBirthday(birthday) {
    const today = new Date();
    const birth = new Date(birthday);
    const thisYearBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (thisYearBirthday < today) {
        thisYearBirthday.setFullYear(today.getFullYear() + 1);
    }
    const diffTime = thisYearBirthday.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
function getDaysSinceLastContact(lastContact) {
    if (!lastContact) return 999;
    const last = new Date(lastContact);
    const today = new Date();
    const diffTime = today.getTime() - last.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BottomNav",
    ()=>BottomNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/house.js [app-ssr] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/bell.js [app-ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/mock-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const navItems = [
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"],
        label: "今日",
        path: "/"
    },
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
        label: "客户",
        path: "/contacts"
    },
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"],
        label: "待办",
        path: "/tasks"
    },
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"],
        label: "我的",
        path: "/profile"
    }
];
function BottomNav() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    // 认证页面不显示底部导航
    if (pathname.startsWith("/auth")) {
        return null;
    }
    const pendingCount = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTasks"].filter((t)=>!t.isCompleted).length;
    const overdueCount = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTasks"].filter((t)=>!t.isCompleted && new Date(t.dueDate) < new Date()).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border safe-area-bottom",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-around h-16 max-w-lg mx-auto",
            children: navItems.map((item)=>{
                const isActive = pathname === item.path || item.path !== "/" && pathname.startsWith(item.path);
                const Icon = item.icon;
                const showBadge = item.path === "/tasks" && pendingCount > 0;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>router.push(item.path),
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("relative flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors touch-active", isActive ? "text-primary" : "text-muted-foreground"),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-5 h-5", isActive && "stroke-[2.5]")
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx",
                                    lineNumber: 45,
                                    columnNumber: 17
                                }, this),
                                showBadge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("absolute -top-1 -right-2 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] font-bold text-white rounded-full px-1", overdueCount > 0 ? "bg-urgent" : "bg-primary"),
                                    children: pendingCount > 99 ? "99+" : pendingCount
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx",
                                    lineNumber: 47,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx",
                            lineNumber: 44,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-medium",
                            children: item.label
                        }, void 0, false, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx",
                            lineNumber: 57,
                            columnNumber: 15
                        }, this)
                    ]
                }, item.path, true, {
                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx",
                    lineNumber: 36,
                    columnNumber: 13
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx",
            lineNumber: 29,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TaskCard",
    ()=>TaskCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/cake.js [app-ssr] (ecmascript) <export default as Cake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/message-square.js [app-ssr] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$repeat$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Repeat$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/repeat.js [app-ssr] (ecmascript) <export default as Repeat>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const typeConfig = {
    // 服务行业类型
    appointment: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"],
        label: "预约"
    },
    care: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"],
        label: "关怀"
    },
    promise: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"],
        label: "承诺"
    },
    birthday: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__["Cake"],
        label: "生日"
    },
    custom: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"],
        label: "待办"
    },
    // 兼容旧类型
    follow_up: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"],
        label: "跟进"
    },
    meeting: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"],
        label: "会议"
    },
    call: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"],
        label: "电话"
    }
};
function TaskCard({ task, onToggleComplete, onClick, showContact = true }) {
    const config = typeConfig[task.type] || typeConfig.custom;
    const Icon = config.icon;
    const formatDate = (date)=>{
        const d = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const targetDate = new Date(d);
        targetDate.setHours(0, 0, 0, 0);
        if (targetDate.getTime() === today.getTime()) {
            return "今天";
        } else if (targetDate.getTime() === tomorrow.getTime()) {
            return "明天";
        } else if (targetDate < today) {
            const days = Math.floor((today.getTime() - targetDate.getTime()) / (1000 * 60 * 60 * 24));
            return `逾期${days}天`;
        }
        return `${d.getMonth() + 1}/${d.getDate()}`;
    };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const isOverdue = !task.isCompleted && dueDate < today;
    const isToday = dueDate.getTime() === today.getTime();
    // 根据状态决定左边框颜色
    const getBorderColor = ()=>{
        if (task.isCompleted) return "border-l-muted-foreground";
        if (isOverdue) return "border-l-urgent";
        if (task.priority === "high" || task.type === "promise") return "border-l-warning";
        if (isToday) return "border-l-primary";
        return "border-l-muted-foreground";
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-3 p-3 bg-card rounded-lg border border-border border-l-[3px] transition-all touch-active", getBorderColor(), task.isCompleted && "opacity-50"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: (e)=>{
                    e.stopPropagation();
                    onToggleComplete?.(task.id);
                },
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all", task.isCompleted ? "bg-success border-success text-success-foreground" : isOverdue ? "border-urgent hover:bg-urgent/10" : "border-muted-foreground/50 hover:border-primary"),
                children: task.isCompleted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    className: "w-3 h-3"
                }, void 0, false, {
                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                    lineNumber: 91,
                    columnNumber: 30
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("font-medium text-sm", task.isCompleted && "line-through text-muted-foreground"),
                                children: task.title
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                                lineNumber: 97,
                                columnNumber: 11
                            }, this),
                            task.type === "promise" && !task.isCompleted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-1.5 py-0.5 text-[10px] font-medium bg-warning/10 text-warning rounded",
                                children: "承诺"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this),
                            task.isRepeating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$repeat$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Repeat$3e$__["Repeat"], {
                                className: "w-3 h-3 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                                lineNumber: 103,
                                columnNumber: 32
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 mt-1 text-xs text-muted-foreground",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-1", isOverdue && "text-urgent font-medium"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                        className: "w-3 h-3"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                                        lineNumber: 108,
                                        columnNumber: 13
                                    }, this),
                                    formatDate(task.dueDate),
                                    task.dueTime && !isOverdue && ` ${task.dueTime}`
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this),
                            showContact && task.contactName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-1 h-1 rounded-full bg-muted-foreground/50"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                                        lineNumber: 114,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: task.contactName
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                                        lineNumber: 115,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                className: "w-4 h-4 text-muted-foreground shrink-0"
            }, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/components/privacy-text.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// components/privacy-text.tsx
__turbopack_context__.s([
    "PrivacyText",
    ()=>PrivacyText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
function PrivacyText({ text, isPrivacy, type = "name", className }) {
    if (!isPrivacy) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: className,
            children: text
        }, void 0, false, {
            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/privacy-text.tsx",
            lineNumber: 15,
            columnNumber: 12
        }, this);
    }
    // 1. 姓名脱敏：保留第一个字，后面变星号
    if (type === "name") {
        if (!text) return null;
        const firstChar = text.charAt(0);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("font-sans", className),
            children: [
                firstChar,
                "**"
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/privacy-text.tsx",
            lineNumber: 22,
            columnNumber: 12
        }, this);
    }
    // 2. 电话脱敏：保留后四位
    if (type === "phone") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("font-mono", className),
            children: [
                "***-****-",
                text.slice(-4)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/privacy-text.tsx",
            lineNumber: 27,
            columnNumber: 12
        }, this);
    }
    // 3. 模糊模式（适用于备注、详情）：直接模糊掉，且不可选中复制
    // select-none 防止用户虽然看不见但复制走了文字
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("filter blur-[6px] select-none opacity-60 transition-all duration-300", className),
        "aria-hidden": "true",
        children: text
    }, void 0, false, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/privacy-text.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// components/quick-entry-drawer.tsx
__turbopack_context__.s([
    "QuickEntryDrawer",
    ()=>QuickEntryDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/mic.js [app-ssr] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$battery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Battery$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/battery.js [app-ssr] (ecmascript) <export default as Battery>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cloud$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CloudOff$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/cloud-off.js [app-ssr] (ecmascript) <export default as CloudOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/dumbbell.js [app-ssr] (ecmascript) <export default as Dumbbell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$feather$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Feather$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/feather.js [app-ssr] (ecmascript) <export default as Feather>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thermometer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Thermometer$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/thermometer.js [app-ssr] (ecmascript) <export default as Thermometer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
// 预设的“脏手”快捷标签
const QUICK_TAGS = [
    {
        id: "tired",
        label: "很疲惫",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$battery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Battery$3e$__["Battery"],
        color: "bg-orange-100 text-orange-700 border-orange-200"
    },
    {
        id: "quiet",
        label: "不说话",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cloud$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CloudOff$3e$__["CloudOff"],
        color: "bg-gray-100 text-gray-700 border-gray-200"
    },
    {
        id: "hard",
        label: "受力重",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__["Dumbbell"],
        color: "bg-blue-100 text-blue-700 border-blue-200"
    },
    {
        id: "soft",
        label: "受力轻",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$feather$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Feather$3e$__["Feather"],
        color: "bg-green-100 text-green-700 border-green-200"
    },
    {
        id: "hot",
        label: "喜水热",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thermometer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Thermometer$3e$__["Thermometer"],
        color: "bg-red-100 text-red-700 border-red-200"
    }
];
function QuickEntryDrawer({ isOpen, onClose }) {
    const [selectedTags, setSelectedTags] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isRecording, setIsRecording] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // 处理标签点击（多选）
    const toggleTag = (id)=>{
        setSelectedTags((prev)=>prev.includes(id) ? prev.filter((t)=>t !== id) : [
                ...prev,
                id
            ]);
    };
    // 模拟保存
    const handleSave = ()=>{
        // 这里可以调用 API 保存
        alert(`已保存！\n标签: ${selectedTags.join(", ")}\n语音备注: ${note || "无"}`);
        // 重置并关闭
        setSelectedTags([]);
        setNote("");
        onClose();
    };
    // 模拟语音录入
    const startRecording = ()=>{
        setIsRecording(true);
        setTimeout(()=>{
            setNote("（模拟语音转文字）客户说下周二要去参加婚礼，可能会穿高跟鞋。");
            setIsRecording(false);
        }, 1500);
    };
    // 防止背景滚动
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return ()=>{
            document.body.style.overflow = "unset";
        };
    }, [
        isOpen
    ]);
    // 动画样式控制
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex flex-col justify-end",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity",
                onClick: onClose
            }, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative bg-background w-full rounded-t-[24px] p-5 pb-8 shadow-2xl animate-in slide-in-from-bottom duration-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-12 h-1.5 bg-muted rounded-full mx-auto mb-6 opacity-50"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-bold",
                                        children: "快速记一笔"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                        lineNumber: 83,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground",
                                        children: "刚才服务感觉怎么样？"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                        lineNumber: 84,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                lineNumber: 82,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onClose,
                                className: "p-2 bg-muted/50 rounded-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                    lineNumber: 87,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-3 mb-6",
                        children: QUICK_TAGS.map((tag)=>{
                            const isSelected = selectedTags.includes(tag.id);
                            const Icon = tag.icon;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>toggleTag(tag.id),
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("h-[70px] flex items-center justify-center gap-3 rounded-2xl border-2 transition-all active:scale-95 touch-manipulation", isSelected ? `${tag.color} border-current font-bold shadow-sm` : "bg-card border-transparent text-muted-foreground hover:bg-muted/50"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-6 h-6", isSelected ? "stroke-[2.5px]" : "stroke-2")
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                        lineNumber: 107,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-lg",
                                        children: tag.label
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                        lineNumber: 108,
                                        columnNumber: 25
                                    }, this),
                                    isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                        className: "w-5 h-5 ml-1"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                        lineNumber: 109,
                                        columnNumber: 40
                                    }, this)
                                ]
                            }, tag.id, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                lineNumber: 97,
                                columnNumber: 21
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-medium mb-3 text-muted-foreground",
                                children: "补充备注"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                lineNumber: 117,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onMouseDown: startRecording,
                                onTouchStart: startRecording,
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-full h-[60px] rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all select-none", isRecording ? "bg-red-50 text-red-600 border border-red-200" : "bg-muted/30 text-primary border border-dashed border-primary/30"),
                                children: isRecording ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "animate-pulse font-bold",
                                            children: "正在聆听..."
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                            lineNumber: 128,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-2 h-2 bg-red-600 rounded-full animate-bounce"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                            lineNumber: 129,
                                            columnNumber: 25
                                        }, this)
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                            lineNumber: 133,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: note ? "已录入语音 (点击重录)" : "按住说话"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                            lineNumber: 134,
                                            columnNumber: 25
                                        }, this)
                                    ]
                                }, void 0, true)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this),
                            note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 p-3 bg-muted/30 rounded-lg text-sm text-foreground/80 leading-relaxed",
                                children: note
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                                lineNumber: 140,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleSave,
                        className: "w-full h-14 bg-primary text-primary-foreground text-lg font-bold rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2",
                        children: "保存记录"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client"
// import { useState, useMemo } from "react"
// import { useRouter } from "next/navigation"
// import { AlertTriangle, Clock, Cake, ChevronRight, Plus, Search } from "lucide-react"
// import { BottomNav } from "@/components/bottom-nav"
// import { TaskCard } from "@/components/task-card"
// import { ContactCard } from "@/components/contact-card"
// import { mockContacts, mockTasks, getDaysSinceLastContact, getDaysUntilBirthday } from "@/lib/mock-data"
// import { cn } from "@/lib/utils"
// export default function TodayPage() {
//   const router = useRouter()
//   const [tasks, setTasks] = useState(mockTasks)
//   const today = new Date()
//   today.setHours(0, 0, 0, 0)
//   // 逾期任务
//   const overdueTasks = useMemo(
//     () =>
//       tasks
//         .filter((t) => !t.isCompleted && new Date(t.dueDate) < today)
//         .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()),
//     [tasks, today],
//   )
//   // 今日预约/待办
//   const todayTasks = useMemo(
//     () =>
//       tasks
//         .filter((t) => {
//           const dueDate = new Date(t.dueDate)
//           dueDate.setHours(0, 0, 0, 0)
//           return !t.isCompleted && dueDate.getTime() === today.getTime()
//         })
//         .sort((a, b) => {
//           // 高优先级排前面
//           const priorityOrder = { high: 0, medium: 1, low: 2 }
//           return priorityOrder[a.priority] - priorityOrder[b.priority]
//         }),
//     [tasks, today],
//   )
//   // 今日预约客户（预约类型的任务）
//   const todayAppointments = useMemo(
//     () => todayTasks.filter((t) => t.type === "appointment"),
//     [todayTasks],
//   )
//   // 长时间未到店的客人
//   const needServiceClients = useMemo(
//     () =>
//       mockContacts
//         .filter((c) => {
//           const lastService = c.lastService || c.lastContact
//           const frequency = c.serviceFrequency || c.contactFrequency || 30
//           if (!lastService) return false
//           const days = getDaysSinceLastContact(lastService)
//           return days > frequency
//         })
//         .sort((a, b) => {
//           const lastA = a.lastService || a.lastContact
//           const lastB = b.lastService || b.lastContact
//           const freqA = a.serviceFrequency || a.contactFrequency || 30
//           const freqB = b.serviceFrequency || b.contactFrequency || 30
//           const daysA = getDaysSinceLastContact(lastA) - freqA
//           const daysB = getDaysSinceLastContact(lastB) - freqB
//           return daysB - daysA // 超期越多越靠前
//         })
//         .slice(0, 3),
//     [],
//   )
//   // 近期生日（7天内）
//   const upcomingBirthdays = useMemo(
//     () =>
//       mockContacts
//         .filter((c) => {
//           if (!c.birthday) return false
//           const days = getDaysUntilBirthday(c.birthday)
//           return days >= 0 && days <= 7
//         })
//         .sort((a, b) => {
//           const daysA = getDaysUntilBirthday(a.birthday!)
//           const daysB = getDaysUntilBirthday(b.birthday!)
//           return daysA - daysB
//         }),
//     [],
//   )
//   const handleToggleTask = (id: string) => {
//     setTasks((prev) =>
//       prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted, completedAt: new Date().toISOString() } : t)),
//     )
//   }
//   // 统计
//   const stats = {
//     overdue: overdueTasks.length,
//     today: todayTasks.length,
//     appointments: todayAppointments.length,
//     needService: needServiceClients.length,
//   }
//   const hasUrgentItems = stats.overdue > 0 || stats.needService > 0
//   return (
//     <div className="min-h-screen bg-background pb-20">
//       {/* 顶部区域 */}
//       <header
//         className={cn(
//           "px-4 pt-12 pb-5 safe-area-top",
//           hasUrgentItems ? "bg-urgent text-urgent-foreground" : "bg-primary text-primary-foreground",
//         )}
//       >
//         <div className="flex items-center justify-between mb-3">
//           <div>
//             <p className="text-sm opacity-80">
//               {new Date().toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "long" })}
//             </p>
//             <h1 className="text-xl font-bold mt-0.5">{hasUrgentItems ? "有事要处理" : "今日行动"}</h1>
//           </div>
//           <button
//             onClick={() => router.push("/contacts/search")}
//             className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
//           >
//             <Search className="w-5 h-5" />
//           </button>
//         </div>
//         {/* 快捷统计 */}
//         <div className="grid grid-cols-3 gap-2">
//           <div className={cn("rounded-xl p-3 text-center", stats.overdue > 0 ? "bg-white/20" : "bg-white/10")}>
//             <p className="text-2xl font-bold">{stats.overdue}</p>
//             <p className="text-xs opacity-80">已逾期</p>
//           </div>
//           <div className="bg-white/10 rounded-xl p-3 text-center">
//             <p className="text-2xl font-bold">{stats.appointments || stats.today}</p>
//             <p className="text-xs opacity-80">{stats.appointments > 0 ? "今日预约" : "今日待办"}</p>
//           </div>
//           <div className={cn("rounded-xl p-3 text-center", stats.needService > 0 ? "bg-white/20" : "bg-white/10")}>
//             <p className="text-2xl font-bold">{stats.needService}</p>
//             <p className="text-xs opacity-80">未到店</p>
//           </div>
//         </div>
//       </header>
//       <main className="px-4 py-4 space-y-5">
//         {/* 逾期任务 - 必须做 */}
//         {overdueTasks.length > 0 && (
//           <section>
//             <div className="flex items-center gap-2 mb-2">
//               <AlertTriangle className="w-4 h-4 text-urgent" />
//               <h2 className="font-semibold text-urgent">已逾期</h2>
//               <span className="text-xs text-urgent bg-urgent/10 px-1.5 py-0.5 rounded">{overdueTasks.length}</span>
//             </div>
//             <div className="space-y-2">
//               {overdueTasks.map((task) => (
//                 <TaskCard
//                   key={task.id}
//                   task={task}
//                   onToggleComplete={handleToggleTask}
//                   onClick={() => router.push(`/tasks/${task.id}`)}
//                 />
//               ))}
//             </div>
//           </section>
//         )}
//         {/* 今日预约 */}
//         {todayAppointments.length > 0 && (
//           <section>
//             <div className="flex items-center justify-between mb-2">
//               <div className="flex items-center gap-2">
//                 <Clock className="w-4 h-4 text-primary" />
//                 <h2 className="font-semibold">今日预约</h2>
//                 <span className="text-xs text-primary bg-primary/10 px-1.5 py-0.5 rounded">
//                   {todayAppointments.length}
//                 </span>
//               </div>
//               <button onClick={() => router.push("/tasks")} className="text-sm text-primary flex items-center">
//                 全部 <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//             <div className="space-y-2">
//               {todayAppointments.map((task) => (
//                 <TaskCard
//                   key={task.id}
//                   task={task}
//                   onToggleComplete={handleToggleTask}
//                   onClick={() => router.push(`/tasks/${task.id}`)}
//                 />
//               ))}
//             </div>
//           </section>
//         )}
//         {/* 今日待办（承诺、关怀、生日等） */}
//         {(() => {
//           const todayOtherTasks = todayTasks.filter(
//             (t) => t.type !== "appointment" && (t.type === "promise" || t.type === "care" || t.type === "birthday"),
//           )
//           return (
//             <section>
//               <div className="flex items-center justify-between mb-2">
//                 <div className="flex items-center gap-2">
//                   <Clock className="w-4 h-4 text-primary" />
//                   <h2 className="font-semibold">今天要做</h2>
//                   {todayOtherTasks.length > 0 && (
//                     <span className="text-xs text-primary bg-primary/10 px-1.5 py-0.5 rounded">
//                       {todayOtherTasks.length}
//                     </span>
//                   )}
//                 </div>
//                 <button onClick={() => router.push("/tasks")} className="text-sm text-primary flex items-center">
//                   全部 <ChevronRight className="w-4 h-4" />
//                 </button>
//               </div>
//               {todayOtherTasks.length > 0 ? (
//                 <div className="space-y-2">
//                   {todayOtherTasks.map((task) => (
//                     <TaskCard
//                       key={task.id}
//                       task={task}
//                       onToggleComplete={handleToggleTask}
//                       onClick={() => router.push(`/tasks/${task.id}`)}
//                     />
//                   ))}
//                 </div>
//               ) : (
//                 <div className="py-8 text-center text-muted-foreground text-sm bg-muted/50 rounded-xl">
//                   <p>今天没有待办事项</p>
//                   <button
//                     onClick={() => router.push("/tasks/new")}
//                     className="mt-2 text-primary text-xs underline"
//                   >
//                     创建待办
//                   </button>
//                 </div>
//               )}
//             </section>
//           )
//         })()}
//         {/* 长时间未到店的客人 */}
//         {needServiceClients.length > 0 && (
//           <section>
//             <div className="flex items-center justify-between mb-2">
//               <div className="flex items-center gap-2">
//                 <AlertTriangle className="w-4 h-4 text-warning" />
//                 <h2 className="font-semibold">长时间未到店</h2>
//               </div>
//               <button
//                 onClick={() => router.push("/contacts/need-service")}
//                 className="text-sm text-primary flex items-center"
//               >
//                 更多 <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//             <div className="space-y-2">
//               {needServiceClients.map((contact) => (
//                 <ContactCard key={contact.id} contact={contact} />
//               ))}
//             </div>
//           </section>
//         )}
//         {/* 近期生日 */}
//         {upcomingBirthdays.length > 0 && (
//           <section>
//             <div className="flex items-center gap-2 mb-2">
//               <Cake className="w-4 h-4 text-pink-500" />
//               <h2 className="font-semibold">生日提醒</h2>
//             </div>
//             <div className="space-y-2">
//               {upcomingBirthdays.map((contact) => {
//                 const days = getDaysUntilBirthday(contact.birthday!)
//                 return (
//                   <div
//                     key={contact.id}
//                     onClick={() => router.push(`/contacts/${contact.id}`)}
//                     className="flex items-center gap-3 p-3 bg-gradient-to-r from-pink-50 to-orange-50 dark:from-pink-950/30 dark:to-orange-950/30 rounded-xl border border-pink-100 dark:border-pink-900/50 touch-active"
//                   >
//                     <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white font-medium">
//                       {contact.name.slice(0, 1)}
//                     </div>
//                     <div className="flex-1">
//                       <p className="font-medium">{contact.name}</p>
//                       <p className="text-xs text-pink-600 dark:text-pink-400">
//                         {days === 0 ? "今天生日！" : `${days}天后生日`}
//                       </p>
//                     </div>
//                     <ChevronRight className="w-4 h-4 text-pink-400" />
//                   </div>
//                 )
//               })}
//             </div>
//           </section>
//         )}
//         {/* 快捷操作 */}
//         <section className="pt-2">
//           <div className="grid grid-cols-2 gap-3">
//             <button
//               onClick={() => router.push("/contacts/new")}
//               className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border touch-active"
//             >
//               <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
//                 <Plus className="w-5 h-5" />
//               </div>
//               <span className="font-medium">添加客人</span>
//             </button>
//             <button
//               onClick={() => router.push("/tasks/new")}
//               className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border touch-active"
//             >
//               <div className="w-10 h-10 rounded-lg bg-warning/10 text-warning flex items-center justify-center">
//                 <Clock className="w-5 h-5" />
//               </div>
//               <span className="font-medium">新建待办</span>
//             </button>
//           </div>
//         </section>
//       </main>
//       <BottomNav />
//     </div>
//   )
// }
__turbopack_context__.s([
    "default",
    ()=>TodayPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/cake.js [app-ssr] (ecmascript) <export default as Cake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/eye-off.js [app-ssr] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
// 组件引入
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$bottom$2d$nav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$task$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx [app-ssr] (ecmascript)"); // 保留用于普通待办
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$privacy$2d$text$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/privacy-text.tsx [app-ssr] (ecmascript)"); // 刚才实现的隐私组件
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$quick$2d$entry$2d$drawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/quick-entry-drawer.tsx [app-ssr] (ecmascript)"); // 刚才实现的快捷录入组件
// 工具和数据
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/mock-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
function TodayPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    // 1. 状态管理
    const [isPrivacyMode, setIsPrivacyMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true) // 默认开启隐私模式
    ;
    const [isDrawerOpen, setIsDrawerOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false) // 控制快捷录入抽屉
    ;
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTasks"]);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // --- 数据逻辑处理 (保留原有的强大逻辑) ---
    // 1. 逾期任务
    const overdueTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>tasks.filter((t)=>!t.isCompleted && new Date(t.dueDate) < today).sort((a, b)=>new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()), [
        tasks,
        today
    ]);
    // 2. 今日所有任务
    const todayTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>tasks.filter((t)=>{
            const dueDate = new Date(t.dueDate);
            dueDate.setHours(0, 0, 0, 0);
            return !t.isCompleted && dueDate.getTime() === today.getTime();
        }).sort((a, b)=>{
            const priorityOrder = {
                high: 0,
                medium: 1,
                low: 2
            };
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }), [
        tasks,
        today
    ]);
    // 3. 今日预约 (特殊分类)
    const todayAppointments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>todayTasks.filter((t)=>t.type === "appointment"), [
        todayTasks
    ]);
    // 4. 其他待办 (承诺、关怀等)
    const todayOtherTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>todayTasks.filter((t)=>t.type !== "appointment"), [
        todayTasks
    ]);
    // 5. 老客维护 (搞钱机会：长时间未到店)
    const needServiceClients = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].filter((c)=>{
            const lastService = c.lastService || c.lastContact;
            const frequency = c.serviceFrequency || c.contactFrequency || 30;
            if (!lastService) return false;
            const days = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(lastService);
            return days > frequency;
        }).sort((a, b)=>{
            // 逻辑：超期越久排越前
            const daysA = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(a.lastService || "");
            const daysB = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(b.lastService || "");
            return daysB - daysA;
        }).slice(0, 3), []);
    // 6. 近期生日
    const upcomingBirthdays = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].filter((c)=>{
            if (!c.birthday) return false;
            const days = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(c.birthday);
            return days >= 0 && days <= 7;
        }).sort((a, b)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(a.birthday) - (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(b.birthday)), []);
    // 任务完成切换
    const handleToggleTask = (id)=>{
        setTasks((prev)=>prev.map((t)=>t.id === id ? {
                    ...t,
                    isCompleted: !t.isCompleted,
                    completedAt: new Date().toISOString()
                } : t));
    };
    // 统计数据
    const stats = {
        overdue: overdueTasks.length,
        today: todayTasks.length,
        appointments: todayAppointments.length,
        needService: needServiceClients.length
    };
    // 是否有紧急事项 (控制头部颜色)
    const hasUrgentItems = stats.overdue > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background pb-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("px-4 pt-12 pb-5 safe-area-top transition-colors duration-300 shadow-sm", // 视觉优化：除非有逾期，否则使用更柔和的品牌色/橙色
                hasUrgentItems ? "bg-red-500 text-white" : "bg-primary text-primary-foreground"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm opacity-90 font-medium",
                                        children: "下午好，小美 ✨"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 478,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-2xl font-bold mt-1",
                                        children: stats.appointments > 0 ? `今天有 ${stats.appointments} 个预约` : "今天暂无预约"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 481,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 477,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setIsPrivacyMode(!isPrivacyMode),
                                        className: "p-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors",
                                        children: isPrivacyMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 491,
                                            columnNumber: 32
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 491,
                                            columnNumber: 65
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 487,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push("/contacts/search"),
                                        className: "p-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 497,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 493,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 485,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 476,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-3 gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("rounded-xl p-3 text-center", stats.overdue > 0 ? "bg-white/20" : "bg-white/10"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-2xl font-bold",
                                        children: stats.overdue
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 505,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs opacity-80",
                                        children: "已逾期"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 506,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 504,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white/10 rounded-xl p-3 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-2xl font-bold",
                                        children: stats.appointments || stats.today
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 509,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs opacity-80",
                                        children: stats.appointments > 0 ? "今日预约" : "今日待办"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 510,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 508,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("rounded-xl p-3 text-center", stats.needService > 0 ? "bg-white/20" : "bg-white/10"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-2xl font-bold",
                                        children: stats.needService
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 513,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs opacity-80",
                                        children: "搞钱机会"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 514,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 512,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 503,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                lineNumber: 469,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "px-4 py-4 space-y-6",
                children: [
                    overdueTasks.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                        className: "w-4 h-4 text-red-500"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 525,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-semibold text-red-500",
                                        children: "已逾期 (请尽快处理)"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 526,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 524,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: overdueTasks.map((task)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$task$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TaskCard"], {
                                        task: task,
                                        onToggleComplete: handleToggleTask,
                                        onClick: ()=>router.push(`/tasks/${task.id}`)
                                    }, task.id, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 530,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 528,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 523,
                        columnNumber: 11
                    }, this),
                    todayAppointments.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between mb-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-bold text-lg flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                            className: "w-5 h-5 text-primary"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 547,
                                            columnNumber: 17
                                        }, this),
                                        "即将开始"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                    lineNumber: 546,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 545,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: todayAppointments.map((task)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: ()=>router.push(`/tasks/${task.id}`),
                                        className: "bg-card p-4 rounded-xl border border-border shadow-sm active:scale-98 transition-transform",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between items-start",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "font-bold text-lg flex items-center gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$privacy$2d$text$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PrivacyText"], {
                                                                        text: task.clientName || "未知客户",
                                                                        isPrivacy: isPrivacyMode,
                                                                        type: "name"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                        lineNumber: 562,
                                                                        columnNumber: 33
                                                                    }, this),
                                                                    task.priority === 'high' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded",
                                                                        children: "VIP"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                        lineNumber: 563,
                                                                        columnNumber: 62
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 560,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-primary font-medium mt-1 text-sm",
                                                                children: [
                                                                    new Date(task.dueDate).getHours(),
                                                                    ":00 · ",
                                                                    task.title
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 565,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 559,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200 transition-colors",
                                                        onClick: (e)=>{
                                                            e.stopPropagation();
                                                            window.location.href = `tel:123456789`; // 模拟拨号
                                                        },
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                            lineNumber: 577,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 570,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 558,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 pt-3 border-t border-dashed border-border",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-xs text-muted-foreground mb-1.5 flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "避坑小抄:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 584,
                                                                columnNumber: 29
                                                            }, this),
                                                            isPrivacyMode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-[10px] opacity-50",
                                                                children: "(已模糊)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 585,
                                                                columnNumber: 47
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 583,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-wrap gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "px-2 py-1 bg-red-50 text-red-600 text-xs rounded-md font-medium",
                                                                children: "⚠️ 怕冷"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 589,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "bg-muted/30 px-2 py-1 rounded-md text-xs text-foreground/80",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$privacy$2d$text$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PrivacyText"], {
                                                                    text: "上次说最近带孩子很累，肩颈要多按。",
                                                                    isPrivacy: isPrivacyMode,
                                                                    type: "blur"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                    lineNumber: 594,
                                                                    columnNumber: 33
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 593,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 588,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 582,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, task.id, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 553,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 551,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 544,
                        columnNumber: 11
                    }, this),
                    needServiceClients.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-1 h-5 bg-orange-500 rounded-full"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 613,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-bold text-lg",
                                                children: "老客维护 (预计增收)"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 615,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 612,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push("/contacts/need-service"),
                                        className: "text-xs text-muted-foreground flex items-center",
                                        children: [
                                            "全部 ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                className: "w-3 h-3"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 621,
                                                columnNumber: 20
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 617,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 611,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: needServiceClients.map((contact)=>{
                                    const days = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(contact.lastService || "");
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center p-3 bg-gradient-to-r from-orange-50 to-white dark:from-orange-950/20 dark:to-background border border-orange-100 dark:border-orange-900/30 rounded-xl",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold mr-3 shrink-0",
                                                children: contact.name.slice(0, 1)
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 630,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1 min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "font-bold truncate",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$privacy$2d$text$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PrivacyText"], {
                                                            text: contact.name,
                                                            isPrivacy: isPrivacyMode
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                            lineNumber: 635,
                                                            columnNumber: 33
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 634,
                                                        columnNumber: 29
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-xs text-orange-600 mt-1 flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                className: "w-3 h-3"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 638,
                                                                columnNumber: 33
                                                            }, this),
                                                            days,
                                                            "天未到店"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 637,
                                                        columnNumber: 29
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 633,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "px-3 py-1.5 bg-white border border-green-200 text-green-600 text-xs font-bold rounded-lg shadow-sm flex items-center gap-1 active:bg-green-50",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                        className: "w-3.5 h-3.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 644,
                                                        columnNumber: 29
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "微信"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 645,
                                                        columnNumber: 29
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 643,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, contact.id, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 629,
                                        columnNumber: 21
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 625,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 610,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 gap-6",
                        children: [
                            upcomingBirthdays.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__["Cake"], {
                                                className: "w-4 h-4 text-pink-500"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 660,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-semibold",
                                                children: "近期生日"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 661,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 659,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: upcomingBirthdays.map((contact)=>{
                                            const days = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(contact.birthday);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                onClick: ()=>router.push(`/contacts/${contact.id}`),
                                                className: "flex items-center gap-3 p-3 bg-pink-50/50 dark:bg-pink-950/10 rounded-xl border border-pink-100 dark:border-pink-900/50",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-8 h-8 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center text-xs font-bold",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$privacy$2d$text$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PrivacyText"], {
                                                            text: contact.name,
                                                            isPrivacy: isPrivacyMode,
                                                            type: "name"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                            lineNumber: 673,
                                                            columnNumber: 28
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 672,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-sm font-medium",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$privacy$2d$text$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PrivacyText"], {
                                                                    text: contact.name,
                                                                    isPrivacy: isPrivacyMode
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                    lineNumber: 677,
                                                                    columnNumber: 33
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 676,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-xs text-pink-500",
                                                                children: days === 0 ? "今天生日！🎂" : `${days}天后生日`
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                                lineNumber: 679,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 675,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "text-xs bg-white px-2 py-1 rounded border border-pink-200 text-pink-500",
                                                        children: "祝福"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 683,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, contact.id, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 667,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 663,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 658,
                                columnNumber: 13
                            }, this),
                            todayOtherTasks.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                    className: "w-4 h-4 text-muted-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                    lineNumber: 696,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "font-semibold text-muted-foreground",
                                                    children: "其他待办"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                    lineNumber: 697,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 695,
                                            columnNumber: 25
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 694,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: todayOtherTasks.map((task)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$task$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TaskCard"], {
                                                task: task,
                                                onToggleComplete: handleToggleTask,
                                                onClick: ()=>router.push(`/tasks/${task.id}`)
                                            }, task.id, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 702,
                                                columnNumber: 25
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 700,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 693,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 655,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                lineNumber: 519,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-24 right-4 z-40",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setIsDrawerOpen(true),
                    className: "w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg shadow-primary/40 flex items-center justify-center active:scale-90 transition-transform hover:scale-105",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                        className: "w-7 h-7"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 722,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                    lineNumber: 718,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                lineNumber: 717,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$quick$2d$entry$2d$drawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QuickEntryDrawer"], {
                isOpen: isDrawerOpen,
                onClose: ()=>setIsDrawerOpen(false)
            }, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                lineNumber: 729,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$bottom$2d$nav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BottomNav"], {}, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                lineNumber: 735,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
        lineNumber: 466,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__2227ac57._.js.map