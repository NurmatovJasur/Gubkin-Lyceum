import type { Access, FieldAccess } from 'payload';

/**
 * Права доступа.
 *
 * Два уровня:
 *  • editor — редактирует контент сайта;
 *  • admin  — то же самое + добавляет и удаляет других сотрудников.
 *
 * Публичного чтения через API нет: сайт читает контент на сервере, мимо API.
 * Исключение — фотографии, они должны открываться по прямой ссылке.
 */

type UserLike = { id?: number | string; role?: string } | null | undefined;

const roleOf = (user: unknown): string | undefined => (user as UserLike)?.role;

export const isAuthed: Access = ({ req }) => Boolean(req.user);

export const isAdmin: Access = ({ req }) => roleOf(req.user) === 'admin';

export const isAdminField: FieldAccess = ({ req }) => roleOf(req.user) === 'admin';

/** Администратор — любую запись, остальные — только свою. */
export const isAdminOrSelf: Access = ({ req }) => {
  const user = req.user as UserLike;
  if (!user) return false;
  if (user.role === 'admin') return true;
  return { id: { equals: user.id } };
};

/** Обычная коллекция контента: только вошедшие сотрудники. */
export const editorAccess = {
  read: isAuthed,
  create: isAuthed,
  update: isAuthed,
  delete: isAuthed
};

/** Фотографии: читать может любой (иначе не откроются на сайте), менять — только сотрудники. */
export const mediaAccess = {
  read: () => true,
  create: isAuthed,
  update: isAuthed,
  delete: isAuthed
};
