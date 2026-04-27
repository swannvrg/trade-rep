class Test {
    parseAmount(str) {
        const cleanStr = str.trim();
        const parts = cleanStr.split(/\s+/);
        if (parts.length === 1) {
            return parseFloat(parts[0].replace(/\s/g, "").replace(",", ".")) || 0;
        }
        let validAmountStr = parts[parts.length - 1];
        for (let i = parts.length - 2; i >= 0; i--) {
            const p = parts[i];
            if (/^[+-]?\d{1,3}$/.test(p)) {
                const isNextPart3Digits = /^\d{3}(?:,|$)/.test(validAmountStr);
                if (isNextPart3Digits) {
                    validAmountStr = p + validAmountStr;
                }
                else {
                    break;
                }
            }
            else if (/^[+-]$/.test(p)) {
                validAmountStr = p + validAmountStr;
            }
            else {
                break;
            }
        }
        return parseFloat(validAmountStr.replace(/\s/g, "").replace(",", ".")) || 0;
    }
}
const t = new Test();
console.log(t.parseAmount("0,941747 145,50"));
console.log(t.parseAmount("13 513 611,50"));
console.log(t.parseAmount("814582 110,95"));
console.log(t.parseAmount("+262 118,58"));
console.log(t.parseAmount("1 110,95"));
//# sourceMappingURL=test-parse.js.map