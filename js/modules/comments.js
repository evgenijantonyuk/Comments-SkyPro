export let comments = []

export async function fetchComments() {
  try {
    const response = await fetch(
      "https://wedev-api.sky.pro/api/v1/gleb-fokin/comments",
      {
        method: "GET",
      },
    )

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`)
    }

    const data = await response.json()

    comments = data.comments.map((item) => ({
      name: item.author.name,
      date: new Date(item.date)
        .toLocaleString("ru-RU", {
          day: "2-digit",
          month: "2-digit",
          year: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        })
        .replace(",", ""),
      text: item.text,
      likes: item.likes,
      isLiked: item.isLiked,
    }))

    return comments
  } catch (error) {
    console.error("Не удалось загрузить комментарии:", error)
  }
}

export async function postComment({ name, text }) {
  const response = await fetch(
    "https://wedev-api.sky.pro/api/v1/gleb-fokin/comments",
    {
      method: "POST",
      body: JSON.stringify({
        name,
        text,
      }),
    },
  )

  if (response.status === 400) {
    throw new Error("Имя и текст должны быть не короче 3 символов")
  }

  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`)
  }

  return await response.json()
}
