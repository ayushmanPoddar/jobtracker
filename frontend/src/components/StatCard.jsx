function StatCard({ title, value, description, icon }) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-gray-600">
          {title}
        </p>

        <div className="text-gray-500">
          {icon}
        </div>

      </div>

      <p className="mt-4 text-3xl font-bold">
        {value}
      </p>

      <p className="mt-1 text-sm text-gray-500">
        {description}
      </p>

    </div>
  );
}

export default StatCard;