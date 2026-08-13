import { defineConfig } from '@prisma/config';

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL || 'postgresql://postgres:RANDRIANJAFY@127.0.0.1:5432/todo_db?schema=public',
  },
});