import Image from "next/image";
import { SiExpo, SiSteam } from "react-icons/si";
import { technologyLabel } from "./projectLabels";

type Props = {
  id: string;
  size: number;
  labelled?: boolean;
};

export default function TechnologyIcon({ id, size, labelled }: Props) {
  const name = labelled ? technologyLabel(id) : undefined;
  if (id === "expo" || id === "steam") {
    const Icon = id === "steam" ? SiSteam : SiExpo;
    return <Icon size={size} title={name} aria-hidden={!labelled} />;
  }

  const logo = id === "reactNative" ? "react" : id;
  return (
    <Image
      src={`/images/competence/${logo}Logo.png`}
      alt={name ?? ""}
      title={name}
      width={size}
      height={size}
    />
  );
}
