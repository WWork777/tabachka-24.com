import Image from "next/image";
import "./main.scss";
import Hero from "../../components/Home/Hero/Hero";
import Poster from "../../components/Home/Poster/Poster";
import Preview from "../../components/Home/Preview/Preview";
import About from "../../components/Home/About/About";
import New from "../../components/Home/New/New";
import Exclusive from "../../components/Home/Exclusive/Exclusive";
import Reviews from "../../components/Home/Reviews/Reviews";

export const metadata = {
  title:
    "Табачка на районе — сеть магазинов табака и электронных сигарет в Москве",
  description:
    "Интернет-магазин табака, вейпов и электронных сигарет Табачка на районе предлагает купить широкий ассортимент курительных принадлежностей и товаров по оптимальным ценам и с доставкой в пункты выдачи.",
  alternates: {
    canonical: `https://tabachka-24.com`,
  },
  openGraph: {
    title: `Табачка на районе — сеть магазинов табака и электронных сигарет в Москве`,
    description: `Интернет-магазин табака, вейпов и электронных сигарет Табачка на районе предлагает купить широкий ассортимент курительных принадлежностей и товаров по оптимальным ценам и с доставкой в пункты выдачи.`,
    url: `https://tabachka-24.com`,
    images: [
      {
        url: `/favicon/web-app-manifest-512x512`,
        alt: `tabachka-24.com`,
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <h1 className="hidden-h1">
        IQOS Iluma и стики Terea недорого и с доставкой по всей России
      </h1>
      <Hero />
      <Poster />
      <Preview />
      <Exclusive />
      <New />
      <About />
      <Reviews />
    </>
  );
}
