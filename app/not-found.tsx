import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-websiteGreen w-full h-full text-antiFlashWhite flex items-center justify-center">
        <div>
            <h1 className="text-3xl mb-3">صفحه موردنظر یافت نشد.</h1>
            <Link href="/">بازگشت به صفحه اصلی</Link>
        </div>
    </main>
  );
}