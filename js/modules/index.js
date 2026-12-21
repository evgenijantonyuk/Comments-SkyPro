
import { fetchComments } from "./comments.js"
import { renderComments } from "./render.js"
import { initAddCommentListener } from "./listeners.js"

initAddCommentListener()

fetchComments().then(() => {
  renderComments()
})
