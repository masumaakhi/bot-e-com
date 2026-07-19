import Image from "next/image";
import Link from "next/link";

const categories = [
  { id: 1, name: "Men's Collection", count: "124 Products", image: "/images/category_men_1784189131824.png", link: "/men" },
  { id: 2, name: "Women's Collection", count: "156 Products", image: "/images/category_women_1784189144275.png", link: "/women" },
  { id: 3, name: "Kids Collection", count: "89 Products", image: "/images/category_kids_1784189164144.png", link: "/kids" },
  { id: 4, name: "Accessories", count: "45 Products", image: "/images/category_accessories_1784189175161.png", link: "/accessories" },
];

export default function Categories() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Shop by Category</h2>
            <p className="text-gray-500">Explore our latest collections</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={category.link} className="group block relative h-96 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:-translate-y-1 transition-transform duration-300">{category.name}</h3>
                <p className="text-white/80 text-sm group-hover:-translate-y-1 transition-transform duration-300 delay-75">{category.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
