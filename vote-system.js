/**
 * 课堂互动实验 - 投票系统
 * 使用 localStorage 存储投票数据
 */

// 投票数据存储键名
const STORAGE_KEY = 'course_vote_data';

// 初始化投票数据结构
function initVoteData() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }

    // 默认数据结构
    const defaultData = {
        modules: {
            module1: { A: 0, B: 0, C: 0, D: 0 },
            module2: { A: 0, B: 0, C: 0, D: 0, E: 0 },
            module3: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, H: 0 },
            module4: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, H: 0, I: 0, J: 0, K: 0, L: 0 },
            module5: { A: 0, B: 0, C: 0, D: 0, E: 0 },
            module6: { A: 0, B: 0, C: 0, D: 0 },
            module7: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, H: 0, I: 0, J: 0 },
            module8: { A: 0, B: 0, C: 0, D: 0 }
        },
        userVotes: {} // 记录用户是否已投票
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return defaultData;
}

// 获取投票数据
function getVoteData() {
    return initVoteData();
}

// 保存投票数据
function saveVoteData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// 提交投票
function submitVote(moduleId, option) {
    const data = getVoteData();

    // 检查是否已投票
    if (data.userVotes[moduleId]) {
        return { success: false, message: '你已经投过票了', data: data };
    }

    // 记录投票
    if (data.modules[moduleId] && data.modules[moduleId][option] !== undefined) {
        data.modules[moduleId][option]++;
        data.userVotes[moduleId] = option;
        saveVoteData(data);
        return { success: true, message: '投票成功！', data: data };
    }

    return { success: false, message: '无效的选项', data: data };
}

// 获取模块投票统计
function getModuleStats(moduleId) {
    const data = getVoteData();
    const moduleData = data.modules[moduleId];

    if (!moduleData) {
        return null;
    }

    const total = Object.values(moduleData).reduce((sum, count) => sum + count, 0);
    const stats = {};

    for (const [option, count] of Object.entries(moduleData)) {
        stats[option] = {
            count: count,
            percentage: total > 0 ? ((count / total) * 100).toFixed(1) : 0
        };
    }

    return {
        total: total,
        options: stats,
        userVoted: data.userVotes[moduleId] || null
    };
}

// 获取总参与人次
function getTotalParticipants() {
    const data = getVoteData();
    let total = 0;

    for (const moduleId of Object.keys(data.modules)) {
        const moduleData = data.modules[moduleId];
        total += Object.values(moduleData).reduce((sum, count) => sum + count, 0);
    }

    return total;
}

// 检查用户是否已投票
function hasUserVoted(moduleId) {
    const data = getVoteData();
    return !!data.userVotes[moduleId];
}

// 获取用户投票选项
function getUserVote(moduleId) {
    const data = getVoteData();
    return data.userVotes[moduleId] || null;
}

// 重置投票数据（管理员功能）
function resetVoteData() {
    localStorage.removeItem(STORAGE_KEY);
    initVoteData();
}

// 添加模拟数据（演示用）
function addDemoData() {
    const data = getVoteData();

    // 为每个模块添加一些模拟投票
    const demoVotes = {
        module1: { A: 5, B: 12, C: 18, D: 8 },
        module2: { A: 15, B: 22, C: 10, D: 8, E: 5 },
        module3: { A: 8, B: 15, C: 12, D: 6, E: 10, F: 5 },
        module4: { A: 3, B: 5, C: 8, D: 4, E: 6, F: 3, G: 2, H: 4, I: 3, J: 2, K: 1, L: 2 },
        module5: { A: 10, B: 15, C: 20, D: 8, E: 7 },
        module6: { A: 8, B: 25, C: 12, D: 5 },
        module7: { A: 2, B: 4, C: 6, D: 8, E: 12, F: 10, G: 5, H: 3, I: 2, J: 2 },
        module8: { A: 15, B: 20, C: 10, D: 8 }
    };

    for (const [moduleId, votes] of Object.entries(demoVotes)) {
        if (data.modules[moduleId]) {
            for (const [option, count] of Object.entries(votes)) {
                if (data.modules[moduleId][option] !== undefined) {
                    data.modules[moduleId][option] = count;
                }
            }
        }
    }

    saveVoteData(data);
}

// 导出函数
window.VoteSystem = {
    init: initVoteData,
    submit: submitVote,
    getStats: getModuleStats,
    getTotal: getTotalParticipants,
    hasVoted: hasUserVoted,
    getUserVote: getUserVote,
    reset: resetVoteData,
    addDemo: addDemoData
};
