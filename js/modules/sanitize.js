export const escapeHtml = (str) => {
    return str.replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export const unescapeHtml = (str) => {
    return str.replaceAll('&lt;', '<').replaceAll('&gt;', '>')
}
