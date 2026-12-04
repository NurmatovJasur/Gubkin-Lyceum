/**
 * Добавляет узбекский перевод в уже наполненную базу:
 *
 *   npm run seed:uz
 *
 * Русские тексты не меняются. Повторный запуск безопасен, но перезапишет
 * узбекские тексты теми, что лежат в scripts/uz/.
 */
import { getPayload } from 'payload';
import config from '../payload.config';
import { seedUzbek } from './uz/seed';

const keepAlive = setInterval(() => undefined, 1000);

try {
  const payload = await getPayload({ config });
  await seedUzbek(payload);
  clearInterval(keepAlive);
  process.exit(0);
} catch (error) {
  console.error(error);
  clearInterval(keepAlive);
  process.exit(1);
}
