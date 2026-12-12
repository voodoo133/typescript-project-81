# Генератор форм на Typescript

[![hexlet-check](https://github.com/voodoo133/typescript-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/voodoo133/typescript-project-81/actions) [![CI](https://github.com/voodoo133/typescript-project-81/actions/workflows/ci.yml/badge.svg)](https://github.com/voodoo133/typescript-project-81/actions/workflows/ci.yml) [![Coverage](https://sonarcloud.io/api/project_badges/measure?project=voodoo133_typescript-project-81&metric=coverage)](https://sonarcloud.io/summary/new_code?id=voodoo133_typescript-project-81)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/programs/typescript


## Стек

- TypeScript

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

```bash
git clone https://github.com/voodoo133/typescript-project-81.git
cd typescript-project-81
```

## Использование

**Пример использования**

```ts
import HexletCode from '@hexlet/code';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };
const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
  f.input('name');
  f.input('job', { as: 'textarea' });
});

console.log(form);

//  <form action="#" method="post">
//      <input name="name" type="text" value="rob">
//      <textarea cols="20" rows="40" name="job" as="textarea">hexlet</textarea>
//  </form>
```

Для полей можно указать последним параметром дополнительные атрибуты в виде хеша:

```ts
const form = HexletCode.formFor(template, {}, (f) => {
  f.input('name', { class: 'user-input' });
  f.input('job');
});

// <form action="#" method="post">
//   <input name="name" type="text" value="rob" class="user-input">
//   <input name="job" type="text" value="hexlet">
// </form>
```

У полей могут быть дефолтные значения, которые можно переопределить:

```ts
const form = HexletCode.formFor(template, {}, (f) =>
  f.input('job', { as: 'textarea' }));

// <form action="#" method="post">
//   <textarea name="job" cols="20" rows="40">hexlet</textarea>
// </form>


const form = HexletCode.formFor(template, { url: '#' }, (f) =>
  f.input('job', { as: 'textarea', rows: 50, cols: 50 }));

// <form action="#" method="post">
//   <textarea cols="50" rows="50" name="job">hexlet</textarea>
// </form>
```

Форме можно добавлять кнопки:

```ts
const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
  f.input('name');
  f.input('job');
  f.submit();
});

//  <form action="#" method="post">
//      <label for="name">Name</label>
//      <input name="name" type="text" value="rob">
//      <label for="job">Job</label>
//      <textarea cols="20" rows="40" name="job">hexlet</textarea>
//      <input type="submit" value="Save">
//  </form>


const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
  f.input('name');
  f.input('job');
  f.submit('Wow');
});

//  <form action="#" method="post">
//      <label for="name">Name</label>
//      <input name="name" type="text" value="rob">
//      <label for="job">Job</label>
//      <textarea cols="20" rows="40" name="job">hexlet</textarea>
//      <input type="submit" value="Wow">
//  </form>
```

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
