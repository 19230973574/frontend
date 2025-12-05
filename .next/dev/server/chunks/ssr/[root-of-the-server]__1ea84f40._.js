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

// // 联系人类型 - 适用于服务行业（技师、美容师、健身教练等）
// export interface Contact {
//   id: string
//   name: string
//   avatar?: string
//   phone: string
//   wechat?: string
//   email?: string
//   // 服务偏好相关
//   servicePreferences?: string // 喜欢的手法/力度/服务方式
//   taboos?: string // 禁忌部位/过敏情况/注意事项
//   chatTopics?: string // 喜欢的聊天话题
//   serviceHabits?: string // 特殊习惯（喜欢安静/喜欢聊天等）
//   // 服务记录相关
//   lastService?: string // 上次服务时间
//   lastServiceProject?: string // 上次服务项目
//   serviceFrequency: number // 服务频率（天）- 多久来一次
//   // 基础信息
//   level: "S" | "A" | "B" | "C" // 客户等级（S级VIP，A级常客，B级偶尔，C级新客）
//   tags: string[]
//   notes?: string
//   birthday?: string
//   preferences?: string // 个人喜好（保留兼容）
//   familyInfo?: string
//   createdAt: string
//   isFavorite: boolean
//   // 兼容旧字段
//   lastContact?: string // 兼容字段，等同于 lastService
//   lastContactSummary?: string // 上次服务摘要
//   contactFrequency?: number // 兼容字段，等同于 serviceFrequency
// }
// // 待办/提醒类型 - 适用于服务行业
// export interface Task {
//   id: string
//   title: string
//   description?: string
//   contactId?: string
//   contactName?: string
//   dueDate: string
//   dueTime?: string
//   type: "appointment" | "birthday" | "care" | "promise" | "custom" // appointment: 预约, care: 关怀提醒
//   priority: "high" | "medium" | "low"
//   isCompleted: boolean
//   completedAt?: string
//   isRepeating: boolean
//   repeatPattern?: "daily" | "weekly" | "monthly" | "yearly"
//   sourceRecordId?: string
//   createdAt: string
// }
// // 服务记录类型 - 记录每次服务过程和聊天内容
// export interface ServiceRecord {
//   id: string
//   contactId: string
//   contactName: string
//   type: "service" | "chat" | "wechat" | "call" | "other" // service: 服务记录
//   content: string // 服务过程、聊天内容
//   summary?: string
//   date: string
//   serviceProject?: string // 服务项目
//   duration?: number // 服务时长（分钟）
//   promises?: string[] // 承诺（送小礼物、记住特殊要求等）
//   importantInfo?: string[] // 重要信息（孩子考试、工作变动等）
//   healthNotes?: string // 健康关注点（腰疼、肩颈问题等）
//   nextService?: {
//     date: string
//     action: string
//   }
//   createdAt: string
// }
// // 兼容旧类型名
// export type CommunicationRecord = ServiceRecord
// // Mock 联系人数据 - 服务行业场景（技师、美容师等）
// export const mockContacts: Contact[] = [
//   {
//     id: "1",
//     name: "王总",
//     phone: "13800138001",
//     wechat: "wang_vip",
//     level: "S",
//     tags: ["VIP", "常客"],
//     notes: "每周都来，非常熟悉",
//     birthday: "1975-03-15",
//     serviceFrequency: 7,
//     lastService: "2025-01-28",
//     lastServiceProject: "全身按摩",
//     lastContactSummary: "上次服务很满意，聊到孩子高考成绩出来了，很理想",
//     servicePreferences: "喜欢重手法，肩颈和腰部重点",
//     taboos: "腰部有旧伤，不能太用力",
//     chatTopics: "喜欢聊工作和孩子，不喜欢聊私事",
//     serviceHabits: "喜欢安静，服务时不要过多聊天",
//     preferences: "喜欢按摩精油，偏好薰衣草味",
//     familyInfo: "儿子今年高考，成绩理想",
//     createdAt: "2024-06-15",
//     isFavorite: true,
//   },
//   {
//     id: "2",
//     name: "李姐",
//     phone: "13900139002",
//     wechat: "li_regular",
//     level: "A",
//     tags: ["常客", "转介绍"],
//     notes: "每月来2-3次，人很好",
//     serviceFrequency: 14,
//     lastService: "2025-01-20",
//     lastServiceProject: "足疗+肩颈",
//     lastContactSummary: "上次聊到工作压力大，肩颈特别酸",
//     servicePreferences: "中等力度，足疗和肩颈是重点",
//     chatTopics: "喜欢聊生活、美食、旅游",
//     preferences: "喜欢聊天，服务时可以多交流",
//     createdAt: "2024-08-20",
//     isFavorite: true,
//   },
//   {
//     id: "3",
//     name: "张哥",
//     phone: "13700137003",
//     level: "B",
//     tags: ["偶尔来"],
//     birthday: "1985-07-22",
//     serviceFrequency: 30,
//     lastService: "2025-01-10",
//     lastServiceProject: "全身按摩",
//     lastContactSummary: "上次来是朋友介绍，体验不错",
//     servicePreferences: "喜欢轻手法，比较怕疼",
//     chatTopics: "比较内向，不太爱聊天",
//     serviceHabits: "喜欢安静，专注享受服务",
//     createdAt: "2024-10-10",
//     isFavorite: false,
//   },
//   {
//     id: "4",
//     name: "赵姐",
//     phone: "13600136004",
//     level: "B",
//     tags: ["新客"],
//     notes: "第一次来，需要记录偏好",
//     serviceFrequency: 30,
//     lastService: "2024-12-25",
//     lastServiceProject: "首次体验",
//     lastContactSummary: "初次服务，了解了基本需求",
//     servicePreferences: "待观察",
//     createdAt: "2024-11-05",
//     isFavorite: false,
//   },
//   {
//     id: "5",
//     name: "孙总",
//     phone: "13500135005",
//     wechat: "sun_new",
//     level: "C",
//     tags: ["新客"],
//     birthday: "1988-12-01",
//     serviceFrequency: 60,
//     lastService: "2025-01-30",
//     lastServiceProject: "足疗",
//     lastContactSummary: "第一次来，体验不错，可能会再来",
//     servicePreferences: "喜欢足疗，力度适中",
//     createdAt: "2024-12-01",
//     isFavorite: false,
//   },
// ]
// // Mock 待办数据 - 服务行业场景
// export const mockTasks: Task[] = [
//   {
//     id: "1",
//     title: "给王总送按摩精油",
//     description: "答应下次送薰衣草味的按摩精油",
//     contactId: "1",
//     contactName: "王总",
//     dueDate: "2025-02-01",
//     dueTime: "18:00",
//     type: "promise",
//     priority: "high",
//     isCompleted: false,
//     isRepeating: false,
//     sourceRecordId: "1",
//     createdAt: "2025-01-28",
//   },
//   {
//     id: "2",
//     title: "今日预约：李姐 14:00",
//     description: "足疗+肩颈，记得她最近肩颈特别酸",
//     contactId: "2",
//     contactName: "李姐",
//     dueDate: "2025-02-04",
//     dueTime: "14:00",
//     type: "appointment",
//     priority: "high",
//     isCompleted: false,
//     isRepeating: false,
//     createdAt: "2025-01-20",
//   },
//   {
//     id: "3",
//     title: "张哥生日祝福",
//     contactId: "3",
//     contactName: "张哥",
//     dueDate: "2025-07-22",
//     type: "birthday",
//     priority: "medium",
//     isCompleted: false,
//     isRepeating: true,
//     repeatPattern: "yearly",
//     createdAt: "2025-01-01",
//   },
//   {
//     id: "4",
//     title: "关怀：询问李姐肩颈情况",
//     description: "上次她说肩颈特别酸，这次可以主动询问",
//     contactId: "2",
//     contactName: "李姐",
//     dueDate: "2025-02-04",
//     type: "care",
//     priority: "medium",
//     isCompleted: false,
//     isRepeating: false,
//     createdAt: "2025-01-20",
//   },
//   {
//     id: "5",
//     title: "赵姐长时间未到店提醒",
//     description: "已经30天没来了，可以适当关怀",
//     contactId: "4",
//     contactName: "赵姐",
//     dueDate: "2025-01-25",
//     type: "care",
//     priority: "low",
//     isCompleted: false,
//     isRepeating: false,
//     createdAt: "2024-12-25",
//   },
//   {
//     id: "6",
//     title: "给李姐准备肩颈舒缓精油",
//     description: "上次服务时答应今天带给她",
//     contactId: "2",
//     contactName: "李姐",
//     dueDate: new Date().toISOString().split("T")[0], // 今天
//     dueTime: "14:00",
//     type: "promise",
//     priority: "high",
//     isCompleted: false,
//     isRepeating: false,
//     createdAt: "2025-12-01",
//   },
//   {
//     id: "7",
//     title: "关怀：询问王总腰部情况",
//     description: "上次他说腰部不舒服，今天可以主动询问",
//     contactId: "1",
//     contactName: "王总",
//     dueDate: new Date().toISOString().split("T")[0], // 今天
//     type: "care",
//     priority: "medium",
//     isCompleted: false,
//     isRepeating: false,
//     createdAt: "2025-12-01",
//   },
// ]
// // Mock 服务记录 - 服务行业场景
// export const mockRecords: ServiceRecord[] = [
//   {
//     id: "1",
//     contactId: "1",
//     contactName: "王总",
//     type: "service",
//     content:
//       "今天给王总做了全身按摩，重点按了肩颈和腰部。服务过程中聊到孩子高考成绩出来了，很理想，他很开心。他说最近工作压力大，腰部有点不舒服，我帮他重点按了腰部，他感觉很舒服。",
//     summary: "全身按摩，聊到孩子高考成绩理想",
//     date: "2025-01-28",
//     serviceProject: "全身按摩",
//     duration: 90,
//     promises: ["下次送薰衣草味的按摩精油"],
//     importantInfo: ["孩子高考成绩出来了，很理想"],
//     healthNotes: "腰部有旧伤，最近工作压力大，腰部不舒服",
//     nextService: {
//       date: "2025-02-04",
//       action: "记得带按摩精油，询问腰部情况",
//     },
//     createdAt: "2025-01-28",
//   },
//   {
//     id: "2",
//     contactId: "2",
//     contactName: "李姐",
//     type: "service",
//     content:
//       "今天给李姐做了足疗和肩颈按摩。她最近工作压力特别大，肩颈特别酸，我帮她重点按了肩颈，她感觉很舒服。聊到最近工作忙，没时间好好休息，我建议她可以多来放松一下。",
//     summary: "足疗+肩颈，肩颈特别酸",
//     date: "2025-01-20",
//     serviceProject: "足疗+肩颈",
//     duration: 60,
//     healthNotes: "最近工作压力大，肩颈特别酸",
//     nextService: {
//       date: "2025-02-04",
//       action: "主动询问肩颈情况，可以推荐一些缓解方法",
//     },
//     createdAt: "2025-01-20",
//   },
//   {
//     id: "3",
//     contactId: "3",
//     contactName: "张哥",
//     type: "service",
//     content:
//       "今天给张哥做了全身按摩，他比较内向，不太爱聊天，我就专注服务。他喜欢轻手法，比较怕疼，我调整了力度，他感觉很舒服。服务结束后他说下次还会来。",
//     summary: "全身按摩，喜欢轻手法",
//     date: "2025-01-10",
//     serviceProject: "全身按摩",
//     duration: 60,
//     createdAt: "2025-01-10",
//   },
// ]
// // 为了向后兼容，创建别名导出
// export const mockReminders = mockTasks
// export const mockCommunications = mockRecords
// // 标签类型
// export interface Tag {
//   id: string
//   name: string
//   color: string
//   count: number
// }
// // Mock 标签数据 - 服务行业标签
// export const mockTags: Tag[] = [
//   { id: "1", name: "VIP", color: "bg-amber-100 text-amber-700", count: 1 },
//   { id: "2", name: "常客", color: "bg-blue-100 text-blue-700", count: 2 },
//   { id: "3", name: "转介绍", color: "bg-green-100 text-green-700", count: 1 },
//   { id: "4", name: "新客", color: "bg-purple-100 text-purple-700", count: 2 },
//   { id: "5", name: "偶尔来", color: "bg-slate-100 text-slate-700", count: 1 },
//   { id: "6", name: "喜欢聊天", color: "bg-pink-100 text-pink-700", count: 1 },
//   { id: "7", name: "喜欢安静", color: "bg-teal-100 text-teal-700", count: 2 },
//   { id: "8", name: "有禁忌", color: "bg-red-100 text-red-700", count: 1 },
// ]
// // 旧版Reminder类型兼容
// export type Reminder = Task
// // 辅助函数：计算距离下次服务还有几天（兼容旧字段）
// export function getDaysUntilNextContact(contact: Contact): number {
//   const lastService = contact.lastService || contact.lastContact
//   const frequency = contact.serviceFrequency || contact.contactFrequency || 30
//   if (!lastService) return 0
//   const lastDate = new Date(lastService)
//   const nextDate = new Date(lastDate)
//   nextDate.setDate(nextDate.getDate() + frequency)
//   const today = new Date()
//   today.setHours(0, 0, 0, 0)
//   const diffTime = nextDate.getTime() - today.getTime()
//   return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
// }
// // 辅助函数：计算距离生日还有几天
// export function getDaysUntilBirthday(birthday: string): number {
//   const today = new Date()
//   const birth = new Date(birthday)
//   const thisYearBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate())
//   if (thisYearBirthday < today) {
//     thisYearBirthday.setFullYear(today.getFullYear() + 1)
//   }
//   const diffTime = thisYearBirthday.getTime() - today.getTime()
//   return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
// }
// // 辅助函数：计算已经多少天没服务（兼容旧字段）
// export function getDaysSinceLastContact(lastContact?: string): number {
//   if (!lastContact) return 999
//   const last = new Date(lastContact)
//   const today = new Date()
//   const diffTime = today.getTime() - last.getTime()
//   return Math.floor(diffTime / (1000 * 60 * 60 * 24))
// }
// lib/mock-data.ts
// --- 1. 类型定义 (Types) ---
__turbopack_context__.s([
    "getDaysSinceLastContact",
    ()=>getDaysSinceLastContact,
    "getDaysUntilBirthday",
    ()=>getDaysUntilBirthday,
    "mockContacts",
    ()=>mockContacts,
    "mockTasks",
    ()=>mockTasks
]);
// --- 2. 辅助函数：让时间动态化 ---
const now = new Date();
const todayStr = now.toISOString().split('T')[0] // YYYY-MM-DD
;
// 获取相对于今天的日期 (offset: -1 昨天, 1 明天)
function getDate(offset = 0, hour = 10, minute = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    d.setHours(hour, minute, 0, 0);
    return d.toISOString();
}
function getDaysSinceLastContact(dateStr) {
    if (!dateStr) return 0;
    const last = new Date(dateStr);
    const current = new Date();
    const diffTime = Math.abs(current.getTime() - last.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
function getDaysUntilBirthday(birthdayStr) {
    if (!birthdayStr) return 999;
    const today = new Date();
    const birth = new Date(birthdayStr);
    const currentYearBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (currentYearBirthday < today) {
        currentYearBirthday.setFullYear(today.getFullYear() + 1);
    }
    const diffTime = currentYearBirthday.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
const mockContacts = [
    {
        id: 'c1',
        name: '李淑芬',
        gender: 'female',
        avatar: 'https://i.pravatar.cc/150?img=5',
        phone: '13800138000',
        birthday: '1990-12-05',
        tags: [
            '⚠️ 怕冷',
            '受力重',
            'VIP'
        ],
        notes: '上次说最近老公出差了心情不好，右脚脚踝有旧伤不能按。喜欢薰衣草精油。',
        lastService: getDate(-3),
        serviceFrequency: 7,
        profession: '外贸经理',
        balance: 5000
    },
    {
        id: 'c2',
        name: '王建国',
        gender: 'male',
        avatar: 'https://i.pravatar.cc/150?img=11',
        phone: '13900139000',
        tags: [
            '话多',
            '腰肌劳损',
            '不差钱'
        ],
        notes: '做物流的老板，最近海运费涨价了很开心。喜欢聊时政。',
        lastService: getDate(-35),
        serviceFrequency: 15,
        profession: '物流老板',
        balance: 1200
    },
    {
        id: 'c3',
        name: '陈美玲',
        gender: 'female',
        avatar: 'https://i.pravatar.cc/150?img=9',
        phone: '13700137000',
        birthday: getDate(2).split('T')[0],
        tags: [
            '怕痛',
            '喜静'
        ],
        notes: '不喜欢聊天，进来就睡觉。茶水要温的。',
        lastService: getDate(-10),
        serviceFrequency: 30,
        profession: '初中老师'
    },
    {
        id: 'c4',
        name: '张伟',
        gender: 'male',
        avatar: 'https://i.pravatar.cc/150?img=3',
        phone: '13600136000',
        tags: [
            '新客',
            '肩颈硬'
        ],
        notes: '程序员，天天加班，肩颈像石头一样。',
        lastService: getDate(-60),
        serviceFrequency: 30,
        profession: '程序员'
    }
];
const mockTasks = [
    // 1. 焦点任务：下一位 (假设现在是下午，设置一个稍后的时间)
    {
        id: 't1',
        type: 'appointment',
        title: '全身精油 SPA',
        serviceName: '90分钟 · 薰衣草',
        clientName: '李淑芬',
        clientId: 'c1',
        dueDate: getDate(0, new Date().getHours() + 1, 0),
        priority: 'high',
        isCompleted: false
    },
    // 2. 未来的任务：空窗期演示
    {
        id: 't2',
        type: 'appointment',
        title: '肩颈疏通',
        serviceName: '45分钟',
        clientName: '陈美玲',
        clientId: 'c3',
        dueDate: getDate(0, new Date().getHours() + 4, 30),
        priority: 'medium',
        isCompleted: false
    },
    // 3. 逾期任务：昨天的
    {
        id: 't3',
        type: 'todo',
        title: '订购精油',
        clientName: '系统',
        clientId: 'system',
        dueDate: getDate(-1, 10, 0),
        priority: 'medium',
        isCompleted: false
    },
    // 4. 普通待办：今天的
    {
        id: 't4',
        type: 'care',
        title: '回访王总腰痛情况',
        clientName: '王建国',
        clientId: 'c2',
        dueDate: getDate(0, 16, 0),
        priority: 'high',
        isCompleted: false
    }
];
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
"[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProfilePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/bell.js [app-ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$help$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/circle-help.js [app-ssr] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/moon.js [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/node_modules/lucide-react/dist/esm/icons/target.js [app-ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$bottom$2d$nav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/bottom-nav.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$page$2d$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/components/page-header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/app/k-mem/K-Mem/frontend/lib/mock-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function ProfilePage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    // 统计数据
    const stats = {
        totalContacts: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].length,
        aLevel: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].filter((c)=>c.level === "A").length,
        bLevel: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].filter((c)=>c.level === "B").length,
        cLevel: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].filter((c)=>c.level === "C").length,
        pendingTasks: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTasks"].filter((t)=>!t.isCompleted).length,
        completedTasks: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTasks"].filter((t)=>t.isCompleted).length,
        needContact: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockContacts"].filter((c)=>{
            const lastService = c.lastService || c.lastContact;
            const frequency = c.serviceFrequency || c.contactFrequency || 30;
            if (!lastService) return false;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysSinceLastContact"])(lastService) > frequency;
        }).length,
        thisWeekRecords: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockRecords"].filter((r)=>{
            const recordDate = new Date(r.date);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return recordDate >= weekAgo;
        }).length
    };
    const menuSections = [
        {
            title: "设置",
            items: [
                {
                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"],
                    label: "提醒设置",
                    path: "/profile/notifications",
                    desc: "服务频率、生日、关怀提醒"
                },
                {
                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"],
                    label: "客户等级标准",
                    path: "/profile/levels",
                    desc: `A级:${stats.aLevel} B级:${stats.bLevel} C级:${stats.cLevel}`
                },
                {
                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"],
                    label: "深色模式",
                    path: "/profile/theme",
                    trailing: "跟随系统"
                }
            ]
        },
        // {
        //   title: "数据",
        //   items: [
        //     { icon: TrendingUp, label: "工作统计", path: "/profile/stats", desc: "跟进率、完成率" },
        //     { icon: Shield, label: "数据备份", path: "/profile/backup" },
        //   ],
        // },
        {
            title: "支持",
            items: [
                {
                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$help$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"],
                    label: "使用帮助",
                    path: "/profile/help"
                }
            ]
        }
    ];
    const handleLogout = ()=>{
        if (confirm("确定要退出登录吗？")) {
            router.push("/auth/login");
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background pb-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$page$2d$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                title: "我的"
            }, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "px-4 py-4 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        onClick: ()=>router.push("/profile/info"),
                        className: "bg-card rounded-xl border border-border p-4 flex items-center gap-4 touch-active",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-medium",
                                children: "R"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-lg font-semibold",
                                        children: "待办客用户"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                        lineNumber: 84,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground",
                                        children: "点击编辑个人信息"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                        lineNumber: 85,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                className: "w-5 h-5 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-card rounded-xl border border-border p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold mb-3",
                                children: "工作概览"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-4 gap-2 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl font-bold text-primary",
                                                children: stats.totalContacts
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                lineNumber: 95,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground",
                                                children: "客户"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                lineNumber: 96,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                        lineNumber: 94,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl font-bold text-primary",
                                                children: stats.aLevel
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                lineNumber: 99,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground",
                                                children: "A级"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                lineNumber: 100,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl font-bold",
                                                children: stats.thisWeekRecords
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                lineNumber: 103,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground",
                                                children: "本周跟进"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                lineNumber: 104,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                        lineNumber: 102,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: `text-xl font-bold ${stats.needContact > 0 ? "text-urgent" : "text-success"}`,
                                                children: stats.needContact
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                lineNumber: 107,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground",
                                                children: "需联系"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                lineNumber: 110,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                        lineNumber: 106,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    menuSections.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-sm font-medium text-muted-foreground mb-2 px-1",
                                    children: section.title
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-card rounded-xl border border-border divide-y divide-border",
                                    children: section.items.map((item)=>{
                                        const Icon = item.icon;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>router.push(item.path),
                                            className: "w-full flex items-center gap-3 p-4 hover:bg-muted/50 active:bg-muted/50 transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    className: "w-5 h-5 text-muted-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 text-left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: item.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                            lineNumber: 155,
                                                            columnNumber: 23
                                                        }, this),
                                                        "desc" in item && item.desc && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground",
                                                            children: item.desc
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                            lineNumber: 156,
                                                            columnNumber: 55
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                    lineNumber: 154,
                                                    columnNumber: 21
                                                }, this),
                                                "trailing" in item && item.trailing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm text-muted-foreground",
                                                    children: item.trailing
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                    lineNumber: 159,
                                                    columnNumber: 23
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                    className: "w-5 h-5 text-muted-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                                    lineNumber: 161,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, item.path, true, {
                                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                    lineNumber: 144,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, section.title, true, {
                            fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                            lineNumber: 142,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleLogout,
                        className: "w-full flex items-center justify-center gap-2 p-4 bg-card rounded-xl border border-border text-destructive hover:bg-destructive/10 transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                lineNumber: 175,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "退出登录"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                        lineNumber: 171,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-center text-xs text-muted-foreground",
                        children: "RTA · 待办客 v1.0.0"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                        lineNumber: 179,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$app$2f$k$2d$mem$2f$K$2d$Mem$2f$frontend$2f$components$2f$bottom$2d$nav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BottomNav"], {}, void 0, false, {
                fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
                lineNumber: 182,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/app/k-mem/K-Mem/frontend/app/profile/page.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1ea84f40._.js.map