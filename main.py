import os
import asyncio
from aiogram import Bot, Dispatcher, types, F
from aiogram.filters import CommandStart
from aiogram.utils.keyboard import InlineKeyboardBuilder
from aiogram.types import WebAppInfo
from dotenv import load_dotenv

load_dotenv()

# Вставьте ваш токен из @BotFather здесь или в .env
TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")
APP_URL = os.getenv("APP_URL")

bot = Bot(token=TOKEN)
dp = Dispatcher()

@dp.message(CommandStart())
async def start_handler(message: types.Message):
    builder = InlineKeyboardBuilder()
    
    # Ссылка на Web App интерфейс (React приложение)
    builder.row(types.InlineKeyboardButton(
        text="Marketni ochish 🚀", 
        web_app=WebAppInfo(url=APP_URL)
    ))
    
    # Дополнительные кнопки меню
    builder.row(
        types.InlineKeyboardButton(text="Sotib olish 🛒", callback_data="buy"),
        types.InlineKeyboardButton(text="Sotish 💰", callback_data="sell")
    )
    builder.row(
        types.InlineKeyboardButton(text="Mening arizalarim 📋", callback_data="requests"),
        types.InlineKeyboardButton(text="Support 🎧", url="https://t.me/skinlar_support")
    )

    await message.answer(
        f"Assalomu alaykum, {message.from_user.first_name}! 👋\n\n"
        "<b>Skinlar Bozori</b> — premium CS2 skinlar marketplace-ga xush kelibsiz.\n\n"
        "Bizda skinlarni tez va xavfsiz sotib olishingiz yoki sotishingiz mumkin.\n\n"
        "<i>Marketni ochish uchun tugmani bosing:</i>",
        parse_mode="HTML",
        reply_markup=builder.as_markup()
    )

@dp.callback_query(F.data == "buy")
async def buy_callback(callback: types.CallbackQuery):
    await callback.answer("Hozircha skinlar mavjud emas. Tez orada qo'shiladi!", show_alert=True)

async def main():
    print("Бот запущен...")
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())
