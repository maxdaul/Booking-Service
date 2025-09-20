# Сервис для бронирования ресурсов

## Для установки зависимостей:

`npm install`

## Для запуска:

`npm start`

## Эндпоинты:

## Авторизация

### POST /api/register

Регистрация нового пользователя  
**Токен** не требуется  
**Тело:**

```json
{
  "username": "newuser",
  "email": "newuser@mail.com",
  "password": "12345"
}
```

### POST /api/login

Авторизация пользователя, получение JWT  
**Токен** не требуется  
**Тело:**

```json
{
  "username": "newuser",
  "password": "12345"
}
```

### GET /api/profile

Получение данных текущего пользователя  
**Токен:** Bearer


## Пользователи

### PUT /api/users/:id

Обновление прав пользователя   
**Токен:** Bearer (только админ)  
**Тело:**

```json
{
  "rights": "admin"
}
```


## Уведомления

### GET /api/notifications

Получение списка уведомлений пользователя  
**Токен:** Bearer


## Бронирования

### POST /api/bookings

Создание бронирования  
**Токен:** Bearer  
**Тело:**

```json
{
  "resourceId": 3,
  "startTime": "2025-08-01T10:00:00Z",
  "endTime": "2025-08-01T12:00:00Z"
}
```

### GET /api/bookings/my

Получение списка бронирований пользователя  
**Токен:** Bearer

### GET /api/bookings

Получение всех бронирований  
**Токен:** Bearer

### DELETE /api/bookings/:id

Отмена бронирования  
**Токен:** Bearer


## Ресурсы

### POST /api/resources

Создание ресурса  
**Токен:** Bearer (только админ)  
**Тело:**

```json
{
  "name": "Проектор",
  "type": "equipment",
  "description": "Устройство вывода изображения"
}
```

### GET /api/resources

Получение списка ресурсов  
**Токен:** Bearer

### PUT /api/resources/:id

Обновление ресурса  
**Токен:** Bearer (только админ)  
**Тело:**

```json
{
  "name": "Большая переговорная",
  "type": "room",
  "description": "На 20 человек, проектор + доска"
}
```

### DELETE /api/resources/:id

Удаление ресурса  
**Токен:** Bearer (только админ)

## База данных

Postgre - в таблицу users сразу заносится пользователь с правами админа.

```json
{
"username":  "SuperAdmin",
"password": "12345"
}
```


