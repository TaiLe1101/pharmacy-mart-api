export class QRCodeHelper {
    /**
     * Thêm số tiền vào QR code VietQR
     * @param qrCode QR code gốc
     * @param amount Số tiền (VND)
     * @returns QR code đã được cập nhật với số tiền
     */
    static addAmountToQRCode(qrCode: string, amount: number): string {
        // Loại bỏ CRC cũ trước khi xử lý
        let workingQR = qrCode;
        if (workingQR.endsWith('6304')) {
            // Nếu QR chỉ có "6304" mà không có CRC, giữ nguyên
            workingQR = qrCode;
        } else if (
            workingQR.length >= 8 &&
            workingQR.substring(workingQR.length - 8, workingQR.length - 4) ===
                '6304'
        ) {
            // Nếu có CRC đầy đủ (6304XXXX), loại bỏ 4 ký tự CRC cuối
            workingQR = qrCode.substring(0, qrCode.length - 4);
        }

        // Tìm vị trí để chèn trường amount (54)
        // Thường là trước trường country code (58)
        const countryCodeIndex = workingQR.indexOf('5802VN');

        if (countryCodeIndex === -1) {
            throw new Error('Invalid VietQR format');
        }

        // Format số tiền thành chuỗi - VietQR thường dùng số nguyên VND
        const amountStr = amount.toString();
        const amountLength = amountStr.length.toString().padStart(2, '0');
        const amountField = `54${amountLength}${amountStr}`;

        // Chèn trường amount vào QR code
        const beforeCountryCode = workingQR.substring(0, countryCodeIndex);
        const fromCountryCode = workingQR.substring(countryCodeIndex);

        const newQRCode = beforeCountryCode + amountField + fromCountryCode;

        // Tính toán lại CRC (4 ký tự cuối)
        const qrWithoutCRC = newQRCode.endsWith('6304')
            ? newQRCode.substring(0, newQRCode.length - 4)
            : newQRCode;
        const newCRC = this.calculateCRC16(qrWithoutCRC + '6304');

        return qrWithoutCRC + '6304' + newCRC;
    }

    /**
     * Tính toán CRC16-CCITT cho VietQR theo đúng specification
     * Implementation từ VietQR official library
     */
    private static calculateCRC16(data: string): string {
        const polynomial = 0x1021;
        const bytes = Array.from(String(data)).map(
            (char) => char.charCodeAt(0) & 0xff,
        ); // gives 8 bits; higher bits get discarded

        let crc = 0xffff;
        bytes.forEach((byte) => {
            for (let i = 0; i < 8; i++) {
                const bit = 1 === ((byte >> (7 - i)) & 1);
                const c15 = 1 === ((crc >> 15) & 1);
                crc <<= 1;
                if (c15 !== bit) {
                    // XOR operation
                    crc ^= polynomial;
                }
            }
        });
        crc &= 0xffff;

        const crcResult = crc.toString(16).toUpperCase();
        // add padding left if result length < 4 characters
        return crcResult.length >= 4 ? crcResult : `0${crcResult}`;
    }

    /**
     * Kiểm tra xem QR code có hợp lệ không
     * Lưu ý: Một số QR code có thể sử dụng thuật toán CRC khác
     */
    static isValidQRCode(qrCode: string): boolean {
        try {
            // Kiểm tra định dạng cơ bản
            if (!qrCode || qrCode.length < 4) {
                return false;
            }

            // Kiểm tra có chứa các trường cơ bản của QR code
            return qrCode.includes('00020101') && qrCode.includes('5802VN');
        } catch {
            return false;
        }
    }
}
