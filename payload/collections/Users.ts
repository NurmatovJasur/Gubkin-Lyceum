import type { CollectionConfig } from 'payload';
import { isAdmin, isAdminField, isAdminOrSelf } from '../access';

const isProd = process.env.NODE_ENV === 'production';

/**
 * Сотрудники, которые могут входить в админку.
 *
 * Защита входа:
 *  • 5 неверных паролей подряд — вход закрывается на 15 минут;
 *  • сессия живёт 8 часов, затем нужно войти снова;
 *  • пароль не короче 12 символов;
 *  • cookie входа не отдаётся чужим сайтам (sameSite: Strict) и на
 *    боевом сайте передаётся только по https.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Сотрудник', plural: 'Сотрудники (доступ в админку)' },
  admin: {
    group: 'Настройки',
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
    description:
      'Кто может входить в админку. Добавлять и удалять сотрудников может только администратор.'
  },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    cookies: { secure: isProd, sameSite: 'Strict' }
  },
  access: {
    admin: ({ req }) => Boolean(req.user),
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
    unlock: isAdmin
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        const password = data?.password;
        if (typeof password === 'string' && password.length > 0 && password.length < 12) {
          throw new Error('Пароль слишком короткий: нужно не меньше 12 символов.');
        }
        return data;
      }
    ],
    beforeChange: [
      async ({ data, operation, req }) => {
        // Самый первый сотрудник всегда администратор.
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true });
          if (totalDocs === 0) return { ...data, role: 'admin' };
        }
        return data;
      }
    ]
  },
  fields: [
    { name: 'name', label: 'Имя', type: 'text', required: true },
    {
      name: 'role',
      label: 'Права',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Редактор — правит содержимое сайта', value: 'editor' },
        { label: 'Администратор — ещё и управляет сотрудниками', value: 'admin' }
      ],
      access: { create: isAdminField, update: isAdminField }
    }
  ]
};
