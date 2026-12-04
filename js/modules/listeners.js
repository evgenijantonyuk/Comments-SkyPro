import { comments } from './comments.js'
import { renderComments } from './render.js'
import { escapeHtml, unescapeHtml } from './sanitize.js'
import { getFormattedDate } from './date.js'

const nameInputElement = document.querySelector('.add-form-name')
const textInputElement = document.querySelector('.add-form-text')
const addButtonElement = document.querySelector('.add-form-button')

export const initLikeButtonsListeners = () => {
    const likeButtons = document.querySelectorAll('.like-button')

    for (const likeButton of likeButtons) {
        likeButton.addEventListener('click', (event) => {
            event.stopPropagation()
            const index = likeButton.dataset.index
            const comment = comments[index]

            if (comment.isLiked) {
                comment.likes -= 1
                comment.isLiked = false
            } else {
                comment.likes += 1
                comment.isLiked = true
            }

            renderComments()
        })
    }
}

export const initDeleteButtonsListeners = () => {
    const deleteButtons = document.querySelectorAll('.delete-btn')

    for (const deleteButton of deleteButtons) {
        deleteButton.addEventListener('click', (event) => {
            event.stopPropagation()
            const index = deleteButton.dataset.index
            comments.splice(index, 1)

            renderComments()
        })
    }
}

export const initReplyListeners = () => {
    const commentElements = document.querySelectorAll('.comments .comment')

    for (const commentElement of commentElements) {
        commentElement.addEventListener('click', () => {
            const index = commentElement.dataset.index
            const comment = comments[index]

            const cleanText = unescapeHtml(comment.text)
            const cleanName = unescapeHtml(comment.name)

            textInputElement.value = `"${cleanText}\n${cleanName}", `
            textInputElement.focus()
        })
    }
}

export const initAddCommentListener = () => {
    nameInputElement.addEventListener('input', () => {
        nameInputElement.classList.remove('error')
    })

    textInputElement.addEventListener('input', () => {
        textInputElement.classList.remove('error')
    })

    addButtonElement.addEventListener('click', () => {
        let hasError = false

        if (nameInputElement.value.trim() === '') {
            nameInputElement.classList.add('error')
            hasError = true
        } else {
            nameInputElement.classList.remove('error')
        }

        if (textInputElement.value.trim() === '') {
            textInputElement.classList.add('error')
            hasError = true
        } else {
            textInputElement.classList.remove('error')
        }

        if (hasError) {
            return
        }

        comments.push({
            name: escapeHtml(nameInputElement.value),
            date: getFormattedDate(),
            text: escapeHtml(textInputElement.value),
            likes: 0,
            isLiked: false,
        })

        nameInputElement.value = ''
        textInputElement.value = ''

        renderComments()
    })
}
