# NestJS + Vue Load Testing Application

Fullstack приложение для нагрузочного тестирования REST API.

## Технологии

- **Backend**: NestJS, TypeScript, PostgreSQL, Sequelize
- **Frontend**: Vue 3, TypeScript, Axios
- **Infrastructure**: Docker, docker-compose

## Запуск проекта

```bash
docker-compose up --build
```

Приложение будет доступно:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- PostgreSQL: localhost:5432

## Тестирование

### Backend

```bash
docker exec nestjs-app npm test
```

### Frontend

```bash
docker exec vue-app npm run test:unit
```

## Линтеры и форматирование

### Backend

```bash
docker exec nestjs-app npm run lint
docker exec nestjs-app npm run format
```

### Frontend

```bash
docker exec vue-app npm run lint
docker exec vue-app npm run format
```

## API Endpoints

- `GET /items?limit=...&offset=...` - получение списка items с пагинацией
- `GET /health` - проверка состояния сервиса
