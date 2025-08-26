// @ts-check
import { test, expect } from '@playwright/test';

test('complete purchase flow', async ({ page }) => {
  // 1. Открываем страницу
  await page.goto('https://www.saucedemo.com/');
  
  // 2. Вводим в поля наш логин/пароль жмем вход
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // 3. Проверка страницы и добавление товара в корзину
  await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
  await page.locator('#add-to-cart-sauce-labs-onesie').click();

  // 4. Переход в корзину
  await page.locator('#shopping_cart_container').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  // 5. Проверка что выбранный нами товар добавлен в корзину
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Onesie');
  // 6. Переход в оплату
  await page.locator('#checkout').click();
  // 7. Заполнение полей first_name, last_name и zip/postal code
  await page.locator('#first-name').fill('Ivan');
  await page.locator('#last-name').fill('Ivanov');
  await page.locator('#postal-code').fill('332927');
  
  // 8. Нажимаем продолжить
  await page.locator('#continue').click();
  
  // 9. Проверяем что мы на нужной странице и видим выбранный нами товар
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Onesie');
  
  // 10. Жмем кнопку Finish и проверяем текст на странице
  await page.locator('#finish').click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  // 11. Делаем скриншот успешного теста
  await page.screenshot({ path: 'screenshot.png', fullPage: true });
});