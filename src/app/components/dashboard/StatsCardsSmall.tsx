import Image from "next/image";

interface StatCardProps {
  title: string;
  value: string | number;
  change: number; // percentage
  icon: string;
}
const StatsCardsSmall = ({ title, value, change, icon }: StatCardProps) => {
  const isPositive = change >= 0;

  return (
    <>
      <div className="card w-70 bg-base-100 card-xs border-2 p-2 border-gray-100   h-30 flex items-center justify-center">
        <div className="card-body flex justify-between flex-row w-full self-center">
          <div className="flex items-start justify-between flex-col">
            <Image src={icon} alt={title} width={100} height={100} />
            <h2 className="card-title">{title}</h2>
          </div>
          <div className="flex items-center justify-center flex-col">
            <p
              className={`${isPositive ? "text-green-400" : "text-red-400"}  text-2xl`}
            >
              {value}
            </p>
            {/* {Math.abs(change)}% */}
            {/* // arrow down */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className={` ${isPositive ? "text-green-400" : "text-red-400"} size-7`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={`${
                  isPositive
                    ? "M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
                    : "M2.25 6 9 12.75l4.286-4.286a11.948 11.948 0 0 1 4.306 6.43l.776 2.898m0 0 3.182-5.511m-3.182 5.51-5.511-3.181"
                } `}
              />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default StatsCardsSmall;
