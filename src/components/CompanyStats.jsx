const InfoBlock = () => (
  <div className="grid grid-cols-2 sm:flex sm:justify-around gap-4 text-[#0F2C59]">
    {[
      { value: '7', label: 'лет работы' },
      { value: '23', label: 'клиента' },
      { value: '197', label: 'проектов' },
      { value: '12', label: 'бухгалтеров' },
    ].map((item, index) => (
      <div key={index} className="text-center p-2">
        <div className="text-xl sm:text-2xl font-bold">{item.value}</div>
        <div className="text-xs sm:text-sm font-semibold text-[#D2B471]">{item.label}</div>
      </div>
    ))}
  </div>
);

export default function CompanyStats() {
  return (
    <section aria-label="Компания в цифрах" className="pt-18 -mt-8">
      <div className="rounded-xl shadow-2xl bg-white p-6 mx-auto my-8 max-w-[90%] w-full border-2 border-[#D2B471] transition-all duration-300 hover:shadow-3xl">
        <InfoBlock />
      </div>
    </section>
  );
}
