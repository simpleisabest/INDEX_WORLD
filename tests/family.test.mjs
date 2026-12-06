import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const locales = ['en', 'ko', 'ja', 'es', 'pt', 'de', 'fr', 'zh-CN', 'zh-TW', 'hi', 'id', 'it', 'vi'];

test('the BIZAITO family grid is translated in all 13 dictionaries', async () => {
  const keys = [
    'family.eyebrow', 'family.title', 'family.body', 'family.current', 'family.visit',
    'family.inquiry', 'family.kakao',
    ...Array.from({ length: 9 }, (_, index) => `family.name.${index}`),
    ...Array.from({ length: 9 }, (_, index) => `family.tag.${index}`),
    ...Array.from({ length: 9 }, (_, index) => `family.desc.${index}`),
  ];
  for (const locale of locales) {
    const dictionary = await readFile(new URL(`../lib/i18n/dictionaries/${locale}.ts`, import.meta.url), 'utf8');
    for (const key of keys) assert.ok(dictionary.includes(JSON.stringify(key) + ':'), `${locale}: ${key}`);
  }
});

test('the family card grid sits directly above the home footer and links the nine live services', async () => {
  const blocks = await readFile(new URL('../components/blocks.tsx', import.meta.url), 'utf8');
  assert.ok(blocks.indexOf('<FamilyGrid current="index-world" />') > blocks.indexOf('share-section'));
  assert.ok(blocks.indexOf('<FamilyGrid current="index-world" />') < blocks.indexOf('<footer className="shell footer">'));
  const family = await readFile(new URL('../lib/family.ts', import.meta.url), 'utf8');
  for (const url of [
    'https://www.bizaito.com', 'https://www.dbtalk.biz', 'https://backlinksignal.com', 'https://primecodinglab.com',
    'https://fixworld.app', 'https://indexworld.app', 'https://neostools.com', 'https://winnertradingx.com', 'https://kkotbaro.tiny-rice-0de9.workers.dev',
  ]) assert.ok(family.includes(url), url);
});

test('customer inquiries stay on email and the KakaoTalk channel without click-to-call links', async () => {
  for (const file of ['../components/blocks.tsx', '../components/blog-shell.tsx', '../components/policy-page.tsx', '../app/contact/page.tsx']) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /tel:/, file);
  }
  const contact = await readFile(new URL('../app/contact/page.tsx', import.meta.url), 'utf8');
  assert.ok(contact.includes('https://pf.kakao.com/_TxhpeX'));
  assert.match(contact, /이메일과 카카오톡 채널로만/);
});
