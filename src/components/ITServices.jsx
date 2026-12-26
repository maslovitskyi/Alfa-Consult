import { ServiceCard } from './ServicesGrid';

const services = [
  { title: 'ИТ-консалтинг и аудит', items: ['Оценка текущей ИТ-инфраструктуры', 'Рекомендации по оптимизации', 'Помощь в выборе ПО и оборудования'] },
  { title: 'Автоматизация учета', description: 'Настроим 1С под ваши процессы. Поможем убрать ручную рутину, снизить число ошибок и сократим время на закрытие периодов.', items: ['Настройка учетных систем.', 'Автоматическое резервное копирование данных.', 'Подключение и настройка ЭДО.', 'Настройка интеграции с Честным знаком.'] },
  { title: 'ИТ-аутсорсинг', description: 'Оценим текущую ИТ-инфраструктуру и процессы, выявим риски, узкие места и точки роста. Подготовим понятный план оптимизации: что менять, в каком порядке и с каким бюджетом.', items: ['Настройка рабочих мест', 'Помощь с офисным ПО', 'Решение проблем с доступом', 'Консультации по ИТ-вопросам.'] },
  { title: 'Бизнес-телефония и коммуникации', description: 'Подключим и настроим облачную АТС и SIP-телефонию для вашего бизнеса.', items: ['Подключение облачной АТС и SIP-телефонии', 'Настройка номеров, переадресации, IVR и записи звонков', 'Интеграция телефонии с CRM и сайтом.'] },
  { title: 'Продажа 1С', description: 'Подберём и поставим лицензии 1С под задачи вашего бизнеса — от базовых версий до отраслевых решений.', items: ['Сопровождение после покупки: установка, обновления, консультации.'], prices: [['1С:Бухгалтерия', 'от ....... ₽'], ['1С:ЗУП', 'от ....... ₽'], ['1С:УТ, КА', 'от ....... ₽']] },
  { title: 'Битрикс24 для бизнеса', description: 'Поможем подобрать тариф Битрикс24, оформить лицензию, настроить CRM и связать систему с 1С, телефонией и сайтом. Обеспечим поддержку после запуска.', prices: [['Лицензии Битрикс24', 'цена по запросу'], ['Настройка', 'от ....... ₽'], ['Поддержка', 'от ....... ₽/мес'], ['Разработка', 'от ....... ₽/ч']] },
];

export default function ITServices() {
  return (
    <section id="it-services" className="pt-18 -mt-8" aria-labelledby="it-services-title">
      <div className="rounded-xl shadow-2xl bg-white text-black p-6 space-y-6 mx-auto my-8 max-w-[90%] w-full border-2 border-[#D2B471] transition-all duration-300 hover:shadow-3xl">
        <h2 id="it-services-title" className="text-xl sm:text-2xl font-bold text-center text-[#0F2C59]">ИТ-услуги для вашего бизнеса</h2>
        <div className="border-b border-[#D2B471]/50 mb-8 mx-4" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map(({ title, description, items, prices }) => (
            <ServiceCard key={title} title={title}>
              {description && <p>{description}</p>}
              {items?.map(item => <div key={item}>{item}</div>)}
              {prices?.map(([label, price]) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-2 border-b border-[#D2B471]/30 pb-1 last:border-b-0">
                  <span>{label}</span><span className="font-semibold text-[#0F2C59]">{price}</span>
                </div>
              ))}
            </ServiceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
