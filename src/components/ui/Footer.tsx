import { SITE_INFO } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--foreground)] text-white py-12 mt-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-widest mb-4">MAYA</h2>
            <p className="text-gray-400 max-w-xs">
              Կոնտենտ ստեղծող և SMM մասնագետ
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[var(--secondary)]">Կապ</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href={`https://instagram.com/${SITE_INFO.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Instagram: {SITE_INFO.instagram}
                </a>
              </li>
              <li>
                <a 
                  href={`mailto:${SITE_INFO.email}`}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Email: {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-[var(--secondary)]">Բաժիններ</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors">Ծառայություններ</a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-300 hover:text-white transition-colors">Աշխատանքներ</a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors">Իմ մասին</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© {currentYear} Maya։ Բոլոր իրավունքները պաշտպանված են։</p>
        </div>
      </div>
    </footer>
  );
}
