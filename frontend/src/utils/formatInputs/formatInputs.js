import formatStringByPattern from 'format-string-by-pattern';

export const formatWithPhonePattern = (anyString) => {
    let onlyNumbers = formatWithOnlyNumbers(anyString);

    const firstChar = onlyNumbers.charAt(0);
    if (firstChar && firstChar !== "3") {
        if (firstChar === "8") {
            onlyNumbers = "3" + onlyNumbers;
        }
        else {
            onlyNumbers = "38" + onlyNumbers;
        }
    }

    return formatStringByPattern ('+38(000)999-99-99', onlyNumbers);
};

export const formatWithOnlyLetters = (anyString) => (
    anyString.replace(/[^a-zA-Zа-яА-Я]/g, '')
)

export const formatWithOnlyNumbers = (anyString) => (
    anyString.replace(/[^\d]/g, '')
)
