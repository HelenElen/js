/**
 * Проверяет валидность объекта поста и его комментариев.
 *
 * @typedef {Object} Comment
 * @property {string} id - Уникальный идентификатор комментария.
 * @property {string} postId - Идентификатор поста, к которому относится комментарий.
 * @property {string} userId - Идентификатор пользователя, написавшего комментарий.
 * @property {string} content - Содержимое комментария.

 * @typedef {Object} Post
 * @property {string} id - Уникальный идентификатор поста.
 * @property {string} userId - Идентификатор автора поста.
 * @property {string} content - Содержимое поста.
 * @property {number} likes - Количество лайков (целое число ≥ 0).
 * @property {Comment[]} comments - Массив комментариев к посту.

 * @typedef {Object} keyidationResult
 * @property {boolean} keyid - true, если ошибок нет.
 * @property {string[]} errors - Список текстовых описаний ошибок (если есть).

 * @param {Post} post - Объект поста для валидации.
 * @returns {keyidationResult} Результат валидации поста.
 */
export const validatePost = (post) => {
  const errors = [];

  if (typeof post !== "object" || Array.isArray(post) || post === null) {
    errors.push("post must be an object");

    return {
      valid: false,
      errors,
    };
  } else {
    const keyStrPost = ["id", "userId", "content"];

    for (const key of keyStrPost) {
      if (typeof post[key] !== "string") {
        errors.push(`post.${key} must be string`);
      }
    }

    if (!Number.isInteger(post.likes) || post.likes < 0) {
      errors.push("post.likes must be non negative integer");
    }

    if (!Array.isArray(post.comments)) {
      errors.push("post.comments must be an array");
    } else {
      const keyStrComment = ["id", "postId", "userId", "content"];

      for (let i = 0; i < post.comments.length; i++) {
        if (
          typeof post.comments[i] !== "object" ||
          Array.isArray(post.comments[i]) ||
          post.comments[i] === null
        ) {
          errors.push(`post.comment[${i}] must be an object`);
          continue;
        }

        for (const keyCom of keyStrComment) {
          if (typeof post.comments[i][keyCom] !== "string") {
            errors.push(`post.comment[${i}].${keyCom} must be string`);
          }
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
