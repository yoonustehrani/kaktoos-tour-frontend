import Footer from "../ui/footer/Footer"
import Nav from "../ui/nav/Nav"

export default function PageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
        <header className="w-full px-8 py-2 bg-antiFlashWhite">
            <Nav />
        </header>
        <main className="p-3 lg:p-6">
            {children}
        </main>
        <Footer />
    </>
  )
}