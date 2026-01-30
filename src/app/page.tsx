import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center w-full h-lvh items-center">
        <div className="card relative overflow-hidden lg:card-side bg-base-100 w-2xl shadow-sm py-10">
          <figure>
            <Image
              src="/logoIcon.svg"
              loading="eager"
              alt="logo"
              width="100"
              height="100"
              className="absolute  -bottom-10 -left-10 w-30 h-30 "
            />
          </figure>
          <figure>
            <Image
              src="/logoIcon.svg"
              loading="eager"
              alt="logo"
              width="100"
              height="100"
              className="absolute  -top-30 -right-10  w-50 h-50 rotate-180 "
            />
          </figure>
          <div className="card-body z-10  text-center pt-10">
            <p className="text-3xl">
              Start your investments with our platform.
            </p>
            <div className="card-actions justify-center">
              <Link
                href="/dashboard"
                className="font-bold text-xl mt-10 text-blue-950 capitalize animate-bounce underline decoration-2 decoration-wavy decoration-blue-600"
              >
                go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
