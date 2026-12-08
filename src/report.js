const { isDate } = require('node:util/types');

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!isDate(now) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const today = now.getFullYear() * 10_000 + (now.getMonth() + 1) * 100 + now.getDate();
  const counts = new Map();
  for (const { done, due, assignee } of tasks) {
    if (done === true || !isDueDate(due) || Number(due.replaceAll('-', '')) >= today) {
      continue;
    }

    const name = (typeof assignee === 'string' ? assignee.trim() : '') || 'Chưa giao';
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return Object.fromEntries(counts);
}

function isDueDate(due) {
  if (typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) {
    return false;
  }

  const date = new Date(`${due}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === due;
}
module.exports = { countOverdueByAssignee };
