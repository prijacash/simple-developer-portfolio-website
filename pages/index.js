import ContainerBlock from "../components/ContainerBlock";
import AiWork from "../components/AiWork";
import Ventures from "../components/Ventures";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <ContainerBlock>
      <Hero />
      <AiWork />
      <Ventures />
    </ContainerBlock>
  );
}
