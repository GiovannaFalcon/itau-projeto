import Image from "next/image";

import bgHero from "@/assets/bg-hero.jpg";
import { Container } from "@/components/Container";
import ImgAppleStore from "@/assets/btn-apple-store.svg";
import ImgGoogleStore from "@/assets/btn-google-play.svg";
import ArrowExplorer from "@/assets/arrow-explorer.svg";
import Woman from "@/assets/woman.png";

export function Hero() {
  return (
    <section
      className="w-full h-[704px] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgHero.src})` }}
    >
      <Container>
        <div className="flex-1 max-w-[500px]">
          <h1 className="text-white text-7xl font-bold mb-4">
            Tenha o seu banco na palma da mão.
          </h1>
          <p className="text-white text-xl max-w-[408px] mb-8">
            Todas as operações que você precisa em um só lugar. Simples,
            completo e feito para você.
          </p>

          <div className="flex gap-4 mb-24">
            <button>
              <Image src={ImgAppleStore} alt="Icon Apple Store" />
            </button>
            <button>
              <Image src={ImgGoogleStore} alt="Icon Google Store" />
            </button>
          </div>
          <button className="flex items-center gap-3">
            <Image src={ArrowExplorer} alt="Arrow Down Icon" />
            <span className="text-white text-sm font-bold">
              Continue explorando
            </span>
          </button>
        </div>
        <Image src={Woman} alt="Woman Photo" className="mr-[-41px]" />
      </Container>
    </section>
  );
}
export default Hero;
