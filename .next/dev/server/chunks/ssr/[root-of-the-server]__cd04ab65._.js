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
"[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ContactCard",
    ()=>ContactCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/cake.js [app-ssr] (ecmascript) <export default as Cake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/mock-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function ContactCard({ contact, showWarnings = true }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const lastService = contact.lastService || contact.lastContact;
    const frequency = contact.serviceFrequency || contact.contactFrequency || 30;
    const daysSinceService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(lastService);
    const daysUntilBirthday = contact.birthday ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(contact.birthday) : null;
    // 是否需要服务预警（长时间未到店）
    const needsService = lastService ? daysSinceService > frequency : false;
    const overdueDays = needsService ? daysSinceService - frequency : 0;
    // 生日是否临近（7天内）
    const birthdaySoon = daysUntilBirthday !== null && daysUntilBirthday <= 7 && daysUntilBirthday >= 0;
    const getAvatarColor = (name, level)=>{
        if (level === "S") return "bg-amber-500";
        if (level === "A") return "bg-primary";
        if (level === "B") return "bg-emerald-500";
        return "bg-slate-400";
    };
    const getLevelBadge = (level)=>{
        const config = {
            S: {
                bg: "bg-amber-500/10",
                text: "text-amber-600",
                label: "S级"
            },
            A: {
                bg: "bg-primary/10",
                text: "text-primary",
                label: "A级"
            },
            B: {
                bg: "bg-emerald-500/10",
                text: "text-emerald-600",
                label: "B级"
            },
            C: {
                bg: "bg-slate-500/10",
                text: "text-slate-500",
                label: "C级"
            }
        };
        return config[level] || config.C;
    };
    const levelBadge = getLevelBadge(contact.level);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: ()=>router.push(`/contacts/${contact.id}`),
        className: "flex items-center gap-3 p-3 bg-card rounded-xl border border-border touch-active",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative shrink-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-12 h-12 rounded-full flex items-center justify-center text-white font-medium text-lg", getAvatarColor(contact.name, contact.level)),
                        children: contact.name.slice(0, 1)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("absolute -bottom-0.5 -right-0.5 text-[10px] font-bold px-1 rounded", levelBadge.bg, levelBadge.text),
                        children: contact.level
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-medium truncate",
                                children: contact.name
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            contact.isFavorite && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                className: "w-3.5 h-3.5 text-warning fill-warning shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                                lineNumber: 78,
                                columnNumber: 34
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    contact.company && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted-foreground truncate",
                        children: [
                            contact.company,
                            contact.position && ` · ${contact.position}`
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this),
                    contact.lastContactSummary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted-foreground/80 truncate mt-0.5",
                        children: contact.lastContactSummary
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, this),
                    contact.servicePreferences && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted-foreground/60 truncate mt-0.5",
                        children: contact.servicePreferences.split("，")[0]
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this),
                    showWarnings && (needsService || birthdaySoon) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 mt-1.5",
                        children: [
                            needsService && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium bg-urgent/10 text-urgent rounded",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                        className: "w-3 h-3"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                                        lineNumber: 106,
                                        columnNumber: 17
                                    }, this),
                                    overdueDays,
                                    "天未到店"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                                lineNumber: 105,
                                columnNumber: 15
                            }, this),
                            birthdaySoon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium bg-warning/10 text-warning rounded",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__["Cake"], {
                                        className: "w-3 h-3"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                                        lineNumber: 112,
                                        columnNumber: 17
                                    }, this),
                                    daysUntilBirthday === 0 ? "今天生日" : `${daysUntilBirthday}天后生日`
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                                lineNumber: 111,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 103,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-1 shrink-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: (e)=>{
                            e.stopPropagation();
                            window.location.href = `tel:${contact.phone}`;
                        },
                        className: "p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors",
                        "aria-label": "打电话",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    contact.wechat && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: (e)=>{
                            e.stopPropagation();
                            // 复制微信号
                            navigator.clipboard.writeText(contact.wechat);
                            alert(`微信号已复制: ${contact.wechat}`);
                        },
                        className: "p-2 rounded-full bg-success/10 text-success hover:bg-success/20 transition-colors",
                        "aria-label": "微信",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                            lineNumber: 143,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                        lineNumber: 133,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$bottom$2d$nav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$task$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/task-card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$contact$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/contact-card.tsx [app-ssr] (ecmascript)");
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
function TodayPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTasks"]);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // 逾期任务
    const overdueTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>tasks.filter((t)=>!t.isCompleted && new Date(t.dueDate) < today).sort((a, b)=>new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()), [
        tasks,
        today
    ]);
    // 今日预约/待办
    const todayTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>tasks.filter((t)=>{
            const dueDate = new Date(t.dueDate);
            dueDate.setHours(0, 0, 0, 0);
            return !t.isCompleted && dueDate.getTime() === today.getTime();
        }).sort((a, b)=>{
            // 高优先级排前面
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
    // 今日预约客户（预约类型的任务）
    const todayAppointments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>todayTasks.filter((t)=>t.type === "appointment"), [
        todayTasks
    ]);
    // 长时间未到店的客人
    const needServiceClients = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].filter((c)=>{
            const lastService = c.lastService || c.lastContact;
            const frequency = c.serviceFrequency || c.contactFrequency || 30;
            if (!lastService) return false;
            const days = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(lastService);
            return days > frequency;
        }).sort((a, b)=>{
            const lastA = a.lastService || a.lastContact;
            const lastB = b.lastService || b.lastContact;
            const freqA = a.serviceFrequency || a.contactFrequency || 30;
            const freqB = b.serviceFrequency || b.contactFrequency || 30;
            const daysA = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(lastA) - freqA;
            const daysB = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(lastB) - freqB;
            return daysB - daysA // 超期越多越靠前
            ;
        }).slice(0, 3), []);
    // 近期生日（7天内）
    const upcomingBirthdays = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].filter((c)=>{
            if (!c.birthday) return false;
            const days = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(c.birthday);
            return days >= 0 && days <= 7;
        }).sort((a, b)=>{
            const daysA = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(a.birthday);
            const daysB = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(b.birthday);
            return daysA - daysB;
        }), []);
    const handleToggleTask = (id)=>{
        setTasks((prev)=>prev.map((t)=>t.id === id ? {
                    ...t,
                    isCompleted: !t.isCompleted,
                    completedAt: new Date().toISOString()
                } : t));
    };
    // 统计
    const stats = {
        overdue: overdueTasks.length,
        today: todayTasks.length,
        appointments: todayAppointments.length,
        needService: needServiceClients.length
    };
    const hasUrgentItems = stats.overdue > 0 || stats.needService > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background pb-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("px-4 pt-12 pb-5 safe-area-top", hasUrgentItems ? "bg-urgent text-urgent-foreground" : "bg-primary text-primary-foreground"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm opacity-80",
                                        children: new Date().toLocaleDateString("zh-CN", {
                                            month: "long",
                                            day: "numeric",
                                            weekday: "long"
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 119,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-xl font-bold mt-0.5",
                                        children: hasUrgentItems ? "有事要处理" : "今日行动"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 122,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 118,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>router.push("/contacts/search"),
                                className: "p-2.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 117,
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
                                        lineNumber: 135,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs opacity-80",
                                        children: "已逾期"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 136,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 134,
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
                                        lineNumber: 139,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs opacity-80",
                                        children: stats.appointments > 0 ? "今日预约" : "今日待办"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 140,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 138,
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
                                        lineNumber: 143,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs opacity-80",
                                        children: "未到店"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 144,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "px-4 py-4 space-y-5",
                children: [
                    overdueTasks.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                        className: "w-4 h-4 text-urgent"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 154,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-semibold text-urgent",
                                        children: "已逾期"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 155,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs text-urgent bg-urgent/10 px-1.5 py-0.5 rounded",
                                        children: overdueTasks.length
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 156,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 153,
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
                                        lineNumber: 160,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 158,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this),
                    todayAppointments.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                className: "w-4 h-4 text-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 176,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-semibold",
                                                children: "今日预约"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 177,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-primary bg-primary/10 px-1.5 py-0.5 rounded",
                                                children: todayAppointments.length
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 178,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 175,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push("/tasks"),
                                        className: "text-sm text-primary flex items-center",
                                        children: [
                                            "全部 ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 183,
                                                columnNumber: 20
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 182,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 174,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: todayAppointments.map((task)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$task$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TaskCard"], {
                                        task: task,
                                        onToggleComplete: handleToggleTask,
                                        onClick: ()=>router.push(`/tasks/${task.id}`)
                                    }, task.id, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 188,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 186,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 173,
                        columnNumber: 11
                    }, this),
                    (()=>{
                        const todayOtherTasks = todayTasks.filter((t)=>t.type !== "appointment" && (t.type === "promise" || t.type === "care" || t.type === "birthday"));
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                    className: "w-4 h-4 text-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                    lineNumber: 208,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "font-semibold",
                                                    children: "今天要做"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                    lineNumber: 209,
                                                    columnNumber: 19
                                                }, this),
                                                todayOtherTasks.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-primary bg-primary/10 px-1.5 py-0.5 rounded",
                                                    children: todayOtherTasks.length
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                    lineNumber: 211,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 207,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>router.push("/tasks"),
                                            className: "text-sm text-primary flex items-center",
                                            children: [
                                                "全部 ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                    lineNumber: 217,
                                                    columnNumber: 22
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 216,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                    lineNumber: 206,
                                    columnNumber: 15
                                }, this),
                                todayOtherTasks.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: todayOtherTasks.map((task)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$task$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TaskCard"], {
                                            task: task,
                                            onToggleComplete: handleToggleTask,
                                            onClick: ()=>router.push(`/tasks/${task.id}`)
                                        }, task.id, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 223,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                    lineNumber: 221,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "py-8 text-center text-muted-foreground text-sm bg-muted/50 rounded-xl",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "今天没有待办事项"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 233,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>router.push("/tasks/new"),
                                            className: "mt-2 text-primary text-xs underline",
                                            children: "创建待办"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 234,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                    lineNumber: 232,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                            lineNumber: 205,
                            columnNumber: 13
                        }, this);
                    })(),
                    needServiceClients.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                className: "w-4 h-4 text-warning"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 251,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-semibold",
                                                children: "长时间未到店"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 252,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 250,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push("/contacts/need-service"),
                                        className: "text-sm text-primary flex items-center",
                                        children: [
                                            "更多 ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 258,
                                                columnNumber: 20
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 254,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 249,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: needServiceClients.map((contact)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$contact$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ContactCard"], {
                                        contact: contact
                                    }, contact.id, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 263,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 261,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 248,
                        columnNumber: 11
                    }, this),
                    upcomingBirthdays.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cake$3e$__["Cake"], {
                                        className: "w-4 h-4 text-pink-500"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 273,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-semibold",
                                        children: "生日提醒"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 274,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 272,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: upcomingBirthdays.map((contact)=>{
                                    const days = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(contact.birthday);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: ()=>router.push(`/contacts/${contact.id}`),
                                        className: "flex items-center gap-3 p-3 bg-gradient-to-r from-pink-50 to-orange-50 dark:from-pink-950/30 dark:to-orange-950/30 rounded-xl border border-pink-100 dark:border-pink-900/50 touch-active",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white font-medium",
                                                children: contact.name.slice(0, 1)
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 285,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-medium",
                                                        children: contact.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-pink-600 dark:text-pink-400",
                                                        children: days === 0 ? "今天生日！" : `${days}天后生日`
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                        lineNumber: 290,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 288,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                className: "w-4 h-4 text-pink-400"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 294,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, contact.id, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                        lineNumber: 280,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                lineNumber: 276,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 271,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "pt-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>router.push("/contacts/new"),
                                    className: "flex items-center gap-3 p-4 bg-card rounded-xl border border-border touch-active",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 310,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 309,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium",
                                            children: "添加客人"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 312,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                    lineNumber: 305,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>router.push("/tasks/new"),
                                    className: "flex items-center gap-3 p-4 bg-card rounded-xl border border-border touch-active",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-10 h-10 rounded-lg bg-warning/10 text-warning flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                                lineNumber: 319,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 318,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium",
                                            children: "新建待办"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                            lineNumber: 321,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                                    lineNumber: 314,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                            lineNumber: 304,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                        lineNumber: 303,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$bottom$2d$nav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BottomNav"], {}, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
                lineNumber: 327,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/page.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cd04ab65._.js.map