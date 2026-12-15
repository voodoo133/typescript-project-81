import { readFileSync } from "fs";
import path from "path";
import { expect, test } from "vitest";
import HexletCode from "../src/index";

const getFixturePath = (name: string) => path.join(import.meta.dirname, '__fixtures__', name);
const readFixture = (name: string) => readFileSync(getFixturePath(name), 'utf-8');

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

test("render empty form", () => {
  expect(HexletCode.formFor(template, {}, () => { })).toBe('<form method="post" action="#"></form>');
});

test("render empty form with params", () => {
  expect(HexletCode.formFor(template, { url: '/users' }, () => { })).toBe('<form method="post" action="/users"></form>');
});

test("form with two fields", () => {
  expect(HexletCode.formFor(template, { method: 'post' }, (f) => {
    f.input('name');
    f.input('job', { as: 'textarea' });
  }))
    .toBe(readFixture('form-two-fields.html'));
});

test("form field with class", () => {
  expect(HexletCode.formFor(template, {}, (f) => {
    f.input('name', { class: 'user-input' });
    f.input('job');
  }))
    .toBe(readFixture('form-field-with-class.html'));
});

test("form field with custom settings", () => {
  expect(HexletCode.formFor(template, { url: '#' }, (f) => f.input('job', { as: 'textarea', rows: 50, cols: 50 })))
    .toBe(readFixture('form-field-with-custom-settings.html'));
});

test("non‑existent field in the template", () => {
  expect(() => HexletCode.formFor(template, { url: '/users' }, (f) => {
    f.input('name');
    f.input('job', { as: 'textarea' });
    f.input('age');
  }))
    .toThrow("Field 'age' does not exist in the template.")
});

test("form field with default submit", () => {
  expect(HexletCode.formFor(template, { method: 'post' }, (f) => {
    f.input('name');
    f.input('job', { as: 'textarea' });
    f.submit();
  }))
    .toBe(readFixture('form-submit-default.html'));
});

test("form field with named submit", () => {
  expect(HexletCode.formFor(template, { method: 'post' }, (f) => {
    f.input('name');
    f.input('job', { as: 'textarea' });
    f.submit('Wow');
  }))
    .toBe(readFixture('form-submit-with-name.html'));
});

test("form field with label settings", () => {
  expect(HexletCode.formFor(template, { method: 'post' }, (f) => {
    f.input('job', { label: 'Profession', labelHtml: { class: 'label-lg' } });
    f.submit();
  }))
    .toBe(readFixture('form-field-with-label-settings.html'));
});

