import { comments } from './comments.js'
import {
    initLikeButtonsListeners,
    initDeleteButtonsListeners,
    initReplyListeners,
} from './listeners.js'

const commentsListElement = document.querySelector('.comments')

export const renderComments = () => {
    const commentsHtml = comments
        .map((comment, index) => {
            const activeLikeClass = comment.isLiked ? '-active-like' : ''
            return `
                <li class="comment" data-index="${index}">
                    <div class="comment-header">
                        <div>${comment.name}</div>
                        <div>${comment.date}</div>
                    </div>
                    <div class="comment-body">
                        <p class="comment-text">${comment.text}</p>
                    </div>
                    <div class="comment-footer">
                        <div class="delet">
                            <button data-index="${index}" class="delete-btn">Удалить</button>
                        </div>
                        <div class="likes">
                            <span class="likes-counter">${comment.likes}</span>
                            <button data-index="${index}" class="like-button ${activeLikeClass}"></button>
                        </div>
                    </div>
                </li>
            `
        })
        .join('')

    commentsListElement.innerHTML = commentsHtml

    initLikeButtonsListeners()
    initDeleteButtonsListeners()
    initReplyListeners()
}
