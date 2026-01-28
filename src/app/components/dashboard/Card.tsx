type CardProps = {
  title: string;
  change: number;
  children?: React.ReactNode;
};
const Card: React.FC<CardProps> = ({ title, change, children }) => {
  const isPositive = change >= 0;
  return (
    <div className="card  bg-base-100 card-xs border-2 p-5 border-gray-100   flex">
      <div className="card-header border-b border-gray-100 flex justify-between flex-row w-full self-center ">
        <h2 className="card-title">{title}</h2>
        <div className="flex justify-end items-center ">
          <span className="px-2">2,454,02$</span>{" "}
          <span className={`${isPositive ? "text-green-400" : "text-red-400"}`}>
            -10.21%
          </span>
          <span className="ml-3">
            <button type="button" className="btn btn-ghost p-0">
              <svg
                className="w-6 h-6 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="3"
                  d="M12 6h.01M12 12h.01M12 18h.01"
                />
              </svg>
            </button>
          </span>
        </div>
      </div>
      <div className="card-body flex justify-between flex-row w-full self-center p-0 mt-3">
        {children}
      </div>
    </div>
  );
};

export default Card;
