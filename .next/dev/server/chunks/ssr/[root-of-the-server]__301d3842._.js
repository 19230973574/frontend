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
"[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PageHeader",
    ()=>PageHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreVertical$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/ellipsis-vertical.js [app-ssr] (ecmascript) <export default as MoreVertical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function PageHeader({ title, showBack = false, showMore = false, onMore, rightContent, className }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("sticky top-0 z-30 bg-card/95 backdrop-blur-sm border-b border-border safe-area-top", className),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between h-14 px-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 flex-1",
                    children: [
                        showBack && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>router.back(),
                            className: "p-2 -ml-2 rounded-full hover:bg-muted active:bg-muted/80 transition-colors",
                            "aria-label": "返回",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
                                lineNumber: 40,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
                            lineNumber: 35,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-lg font-semibold truncate",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
                            lineNumber: 43,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-1",
                    children: [
                        rightContent,
                        showMore && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onMore,
                            className: "p-2 rounded-full hover:bg-muted active:bg-muted/80 transition-colors",
                            "aria-label": "更多选项",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreVertical$3e$__["MoreVertical"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
                                lineNumber: 54,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
                            lineNumber: 49,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/lib/level-config.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// 客户等级配置 - 共享配置，用于等级标准页面和添加客户页面
// 适用于服务行业：技师、美容师、健身教练等
__turbopack_context__.s([
    "defaultLevels",
    ()=>defaultLevels,
    "getAllLevelConfigs",
    ()=>getAllLevelConfigs,
    "getLevelConfig",
    ()=>getLevelConfig
]);
const defaultLevels = [
    {
        code: "S",
        name: "S级客人",
        description: "每周都来的VIP客人，记得所有细节，优先服务",
        criteria: [
            "每周至少来1次，回头率极高",
            "记得所有服务偏好和禁忌",
            "关系非常熟悉，像老朋友",
            "需要提供最个性化的服务"
        ],
        color: "amber-500",
        bgColor: "bg-amber-500",
        textColor: "text-amber-600",
        defaultFrequency: 7
    },
    {
        code: "A",
        name: "A级客人",
        description: "每月来2-3次的常客，记得主要偏好",
        criteria: [
            "每月来2-3次，回头率较高",
            "记得主要服务偏好和习惯",
            "关系较好，需要用心维护",
            "建议记住关键聊天话题"
        ],
        color: "primary",
        bgColor: "bg-primary",
        textColor: "text-primary",
        defaultFrequency: 14
    },
    {
        code: "B",
        name: "B级客人",
        description: "偶尔来的客人，记得基本喜好",
        criteria: [
            "偶尔来，频率不固定",
            "记得基本服务偏好",
            "需要主动维护关系",
            "可以适当关怀提醒"
        ],
        color: "emerald-500",
        bgColor: "bg-emerald-500",
        textColor: "text-emerald-600",
        defaultFrequency: 30
    },
    {
        code: "C",
        name: "C级客人",
        description: "新客人或很少来的客人，保持基础记录",
        criteria: [
            "新客人或很少来",
            "记录基本信息即可",
            "作为潜在常客培养",
            "首次服务时记录偏好"
        ],
        color: "slate-500",
        bgColor: "bg-slate-500",
        textColor: "text-slate-500",
        defaultFrequency: 60
    }
];
function getLevelConfig(code) {
    return defaultLevels.find((level)=>level.code === code) || defaultLevels[1];
}
function getAllLevelConfigs() {
    return defaultLevels;
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TaskDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/cake.js [app-ssr] (ecmascript) <export default as Cake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$bottom$2d$nav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$page$2d$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/mock-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$level$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/level-config.ts [app-ssr] (ecmascript)");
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
function TaskDetailPage() {
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const taskId = params.id;
    const [task, setTask] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTasks"].find((t)=>t.id === taskId));
    const [showRescheduleModal, setShowRescheduleModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [newDueDate, setNewDueDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [newDueTime, setNewDueTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    if (!task) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-background flex items-center justify-center pb-20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground mb-4",
                        children: "任务不存在"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>router.back(),
                        className: "px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm",
                        children: "返回"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                lineNumber: 38,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
            lineNumber: 37,
            columnNumber: 7
        }, this);
    }
    const contact = task.contactId ? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].find((c)=>c.id === task.contactId) : null;
    const lastRecord = contact ? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockRecords"].find((r)=>r.contactId === contact.id) : null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const isOverdue = !task.isCompleted && dueDate < today;
    const isToday = dueDate.getTime() === today.getTime();
    const handleComplete = ()=>{
        setTask((prev)=>{
            if (!prev) return prev;
            return {
                ...prev,
                isCompleted: true,
                completedAt: new Date().toISOString()
            };
        });
        // TODO: 对接接口保存
        router.back();
    };
    const handleReschedule = ()=>{
        if (!newDueDate) return;
        setTask((prev)=>{
            if (!prev) return prev;
            return {
                ...prev,
                dueDate: newDueDate,
                dueTime: newDueTime || prev.dueTime
            };
        });
        setShowRescheduleModal(false);
    // TODO: 对接接口保存
    };
    const getTaskTypeInfo = ()=>{
        const config = {
            appointment: {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"],
                label: "预约",
                color: "text-primary"
            },
            promise: {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"],
                label: "承诺",
                color: "text-warning"
            },
            care: {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"],
                label: "关怀",
                color: "text-red-500"
            },
            birthday: {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__["Cake"],
                label: "生日",
                color: "text-pink-500"
            },
            custom: {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"],
                label: "待办",
                color: "text-muted-foreground"
            }
        };
        return config[task.type] || config.custom;
    };
    const taskTypeInfo = getTaskTypeInfo();
    const TypeIcon = taskTypeInfo.icon;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background pb-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$page$2d$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                title: "任务详情",
                showBack: true
            }, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                lineNumber: 96,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "px-4 py-4 space-y-4",
                children: [
                    isOverdue && !task.isCompleted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-urgent/10 border border-urgent rounded-xl p-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                    className: "w-5 h-5 text-urgent shrink-0 mt-0.5"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                    lineNumber: 103,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-semibold text-urgent mb-1",
                                            children: "任务已逾期"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 105,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-urgent/80",
                                            children: "这个任务已经超过截止日期，请尽快处理。如果已完成，请标记为完成；如果还需要时间，可以重新安排。"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 106,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                    lineNumber: 104,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                            lineNumber: 102,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-card rounded-xl border border-border p-4 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-10 h-10 rounded-full flex items-center justify-center shrink-0", isOverdue ? "bg-urgent/10" : "bg-primary/10"),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TypeIcon, {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-5 h-5", isOverdue ? "text-urgent" : taskTypeInfo.color)
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 123,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 117,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-semibold",
                                                        children: task.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                        lineNumber: 127,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("px-2 py-0.5 rounded text-xs font-medium", taskTypeInfo.color === "text-warning" && "bg-warning/10 text-warning", taskTypeInfo.color === "text-red-500" && "bg-red-500/10 text-red-500", taskTypeInfo.color === "text-pink-500" && "bg-pink-500/10 text-pink-500", taskTypeInfo.color === "text-primary" && "bg-primary/10 text-primary"),
                                                        children: taskTypeInfo.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                        lineNumber: 128,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 126,
                                                columnNumber: 15
                                            }, this),
                                            task.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: task.description
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 140,
                                                columnNumber: 36
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2 pt-2 border-t border-border",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                className: "w-4 h-4 text-muted-foreground"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 146,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-muted-foreground",
                                                children: "截止时间："
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 147,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("font-medium", isOverdue && "text-urgent"),
                                                children: [
                                                    new Date(task.dueDate).toLocaleDateString("zh-CN", {
                                                        month: "long",
                                                        day: "numeric",
                                                        weekday: "long"
                                                    }),
                                                    task.dueTime && ` ${task.dueTime}`
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 148,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, this),
                                    task.contactName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                className: "w-4 h-4 text-muted-foreground"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 159,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-muted-foreground",
                                                children: "相关客人："
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 160,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>router.push(`/contacts/${task.contactId}`),
                                                className: "text-primary font-medium flex items-center gap-1",
                                                children: [
                                                    task.contactName,
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                        className: "w-3 h-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                        lineNumber: 166,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 161,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 158,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    contact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-card rounded-xl border border-border p-4 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                        className: "w-4 h-4 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 177,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-semibold",
                                        children: "客人信息速览"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 178,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push(`/contacts/${contact.id}`),
                                        className: "ml-auto text-xs text-primary flex items-center gap-1",
                                        children: [
                                            "查看详情 ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                className: "w-3 h-3"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 183,
                                                columnNumber: 22
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 176,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 pb-3 border-b border-border",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-12 h-12 rounded-full flex items-center justify-center text-white font-medium text-lg", (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$level$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLevelConfig"])(contact.level).bgColor),
                                        children: contact.name.slice(0, 1)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 189,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-medium",
                                                children: contact.name
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 198,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$level$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLevelConfig"])(contact.level).name,
                                                    " ·",
                                                    " ",
                                                    contact.servicePreferences?.split("，")[0] || "暂无偏好"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 199,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 197,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 188,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    contact.servicePreferences && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground mb-1",
                                                children: "服务偏好"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 210,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm",
                                                children: contact.servicePreferences
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 211,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 209,
                                        columnNumber: 17
                                    }, this),
                                    contact.taboos && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground mb-1 flex items-center gap-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                        className: "w-3 h-3 text-urgent"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                        lineNumber: 217,
                                                        columnNumber: 21
                                                    }, this),
                                                    "禁忌/注意事项"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 216,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-urgent",
                                                children: contact.taboos
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 220,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 215,
                                        columnNumber: 17
                                    }, this),
                                    contact.lastService && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground mb-1",
                                                children: "上次服务"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 225,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm",
                                                children: [
                                                    new Date(contact.lastService).toLocaleDateString("zh-CN"),
                                                    contact.lastServiceProject && ` · ${contact.lastServiceProject}`
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 226,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 224,
                                        columnNumber: 17
                                    }, this),
                                    lastRecord?.importantInfo && lastRecord.importantInfo.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground mb-1",
                                                children: "重要信息"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 234,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-1",
                                                children: lastRecord.importantInfo.map((info, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "text-sm flex items-start gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                                lineNumber: 238,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: info
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                                lineNumber: 239,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, index, true, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                        lineNumber: 237,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 235,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 233,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 207,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2 pt-2 border-t border-border",
                                children: [
                                    contact.phone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `tel:${contact.phone}`,
                                        className: "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-primary/10 text-primary font-medium text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 254,
                                                columnNumber: 19
                                            }, this),
                                            "打电话"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 250,
                                        columnNumber: 17
                                    }, this),
                                    contact.wechat && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            navigator.clipboard.writeText(contact.wechat);
                                            alert(`微信号已复制: ${contact.wechat}`);
                                        },
                                        className: "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-success/10 text-success font-medium text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                                lineNumber: 266,
                                                columnNumber: 19
                                            }, this),
                                            "微信"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 259,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 248,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                        lineNumber: 175,
                        columnNumber: 11
                    }, this),
                    !task.isCompleted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleComplete,
                                className: "w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-success text-success-foreground font-medium",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 281,
                                        columnNumber: 15
                                    }, this),
                                    "标记为已完成"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 277,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowRescheduleModal(true),
                                className: "w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border bg-card font-medium",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 288,
                                        columnNumber: 15
                                    }, this),
                                    "重新安排时间"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 284,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                        lineNumber: 276,
                        columnNumber: 11
                    }, this),
                    task.isCompleted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-success/10 border border-success rounded-xl p-4 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                className: "w-8 h-8 text-success mx-auto mb-2"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 296,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-medium text-success",
                                children: "任务已完成"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 297,
                                columnNumber: 13
                            }, this),
                            task.completedAt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-success/80 mt-1",
                                children: [
                                    "完成时间：",
                                    new Date(task.completedAt).toLocaleString("zh-CN")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                lineNumber: 299,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                        lineNumber: 295,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            showRescheduleModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black/50 flex items-end z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full bg-background rounded-t-2xl p-4 space-y-4 max-h-[80vh] overflow-y-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between mb-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold",
                                    children: "重新安排时间"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                    lineNumber: 312,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setShowRescheduleModal(false),
                                    className: "p-1",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                        lineNumber: 314,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                    lineNumber: 313,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                            lineNumber: 311,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-sm text-muted-foreground mb-2 block",
                                            children: "日期"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 319,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "date",
                                            value: newDueDate,
                                            onChange: (e)=>setNewDueDate(e.target.value),
                                            className: "w-full p-3 rounded-lg border border-border bg-card",
                                            min: new Date().toISOString().split("T")[0]
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 320,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                    lineNumber: 318,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-sm text-muted-foreground mb-2 block",
                                            children: "时间（选填）"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 329,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "time",
                                            value: newDueTime,
                                            onChange: (e)=>setNewDueTime(e.target.value),
                                            className: "w-full p-3 rounded-lg border border-border bg-card"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 330,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                    lineNumber: 328,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-2 pt-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowRescheduleModal(false),
                                            className: "flex-1 py-2 rounded-lg border border-border",
                                            children: "取消"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 338,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleReschedule,
                                            disabled: !newDueDate,
                                            className: "flex-1 py-2 rounded-lg bg-primary text-primary-foreground disabled:opacity-50",
                                            children: "确定"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                            lineNumber: 344,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                            lineNumber: 317,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                    lineNumber: 310,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                lineNumber: 309,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$bottom$2d$nav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BottomNav"], {}, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
                lineNumber: 357,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/tasks/[id]/page.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__301d3842._.js.map