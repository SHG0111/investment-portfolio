"use client";
import Card from "../components/dashboard/Card";
import Charts from "../components/dashboard/Charts";
import StatsCardsSmall from "../components/dashboard/StatsCardsSmall";

// dashboard home
const DahboardHome = () => {
  return (
    <>
      <div className="grid grid-cols-5 gap-3 mt-8 pb-8 border-b border-gray-100">
        <StatsCardsSmall
          title="Total investment"
          value="$380M"
          change={-12}
          icon="/next.svg"
        />
        <StatsCardsSmall
          title="Total investment"
          value="$380M"
          change={12}
          icon="/next.svg"
        />
        <StatsCardsSmall
          title="Total investment"
          value="$380M"
          change={-12}
          icon="/next.svg"
        />
        <StatsCardsSmall
          title="Total investment"
          value="$380M"
          change={-12}
          icon="/next.svg"
        />
        <StatsCardsSmall
          title="Total investment"
          value="$380M"
          change={-12}
          icon="/next.svg"
        />
      </div>
      <div className="grid grid-cols-2 gap-3 mt-8  ">
        <Card title="Google" change={-12}>
          <Charts change={-12} />
        </Card>
      </div>
    </>
  );
};

export default DahboardHome;
