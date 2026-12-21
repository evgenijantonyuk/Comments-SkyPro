
import { comments } from "./comments.js"
import {
  initLikeButtonsListeners,
  initDeleteButtonsListeners,
  initReplyListeners,
} from "./listeners.js"

export function renderComments() {
  const commentsList = document.querySelector(".comments");
  if (!commentsList) return;

  commentsList.innerHTML = comments
    .map((comment, index) => {
      return `
        <li class="comment" data-index="${index}">
          <div class="comment-header">
            <div>${comment.name}</div>
            <div>${comment.date}</div>
          </div>
          <div class="comment-body">
            <div class="comment-text">${comment.text}</div>
          </div>
          <div class="comment-footer">
            <button class="delete-btn" data-index="${index}">Удалить</button>
            <div class="likes">  
              <span class="likes-counter">${comment.likes}</span>
              <button class="like-button ${comment.isLiked ? "-active-like" : ""}" data-index="${index}"></button>
            </div>
          </div>
        </li>
      `
    })
    .join("")

  initLikeButtonsListeners()
  initDeleteButtonsListeners()
  initReplyListeners()
}
