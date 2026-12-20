export const escapeHtml = (str) => {
    return str.replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

