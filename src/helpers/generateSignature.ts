// utils/signature.util.ts

import * as CryptoJS from 'crypto-js';

interface Params {
    [key: string]: any;
}

export function generateSignature(params: Params, passcode: string): string {
    // 1. Lọc các tham số có giá trị không rỗng
    const filteredEntries = Object.entries(params).filter(
        ([_, value]) => value !== '' && value !== null && value !== undefined,
    );

    // 2. Sắp xếp theo tên tham số theo mã ASCII (phân biệt chữ hoa chữ thường)
    const sortedEntries = filteredEntries.sort(([a], [b]) =>
        a.localeCompare(b),
    );

    // 3. Tạo chuỗi stringA
    const stringA = sortedEntries
        .map(([key, value]) => `${key}=${value}`)
        .join('&');

    // 4. Tạo chuỗi SignText = stringA + &key=passcode
    const signText = `${stringA}&key=${passcode}`;

    // 5. Băm MD5 và chuyển sang chữ hoa
    const signature = CryptoJS.MD5(signText).toString().toUpperCase();

    return signature;
}
