// date.utils.ts
export function getDateRange(
    order: 'day' | 'week' | 'month' | 'year',
    referenceDate: Date,
) {
    const startDate = new Date(referenceDate);
    const endDate = new Date(referenceDate);

    switch (order) {
        case 'day': {
            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(23, 59, 59, 999);
            break;
        }
        case 'week': {
            const dayOfWeek = startDate.getDay(); // 0 (Chủ nhật) đến 6 (Thứ bảy)
            startDate.setDate(startDate.getDate() - dayOfWeek); // Đầu tuần (Chủ nhật)
            startDate.setHours(0, 0, 0, 0);
            endDate.setDate(startDate.getDate() + 6); // Cuối tuần (Thứ bảy)
            endDate.setHours(23, 59, 59, 999);
            break;
        }
        case 'month': {
            startDate.setDate(1);
            startDate.setHours(0, 0, 0, 0);
            endDate.setMonth(endDate.getMonth() + 1);
            endDate.setDate(0); // Ngày cuối cùng của tháng
            endDate.setHours(23, 59, 59, 999);
            break;
        }
        case 'year': {
            startDate.setMonth(0, 1); // 1/1
            startDate.setHours(0, 0, 0, 0);
            endDate.setMonth(11, 31); // 31/12
            endDate.setHours(23, 59, 59, 999);
            break;
        }
    }

    return { startDate, endDate };
}
