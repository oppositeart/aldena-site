export const required = (value) => {
    return value ? undefined : 'Заполните поле'
}

export const lengthSetup = (length) => {
    return (value) => {
        return value && value.length === length ? undefined : 'Заполните поле'
    }
};
