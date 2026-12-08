import { StaticImageData } from "next/image";

type ImageOwnProps<T extends React.ElementType> = {
  className: string;
  image: string | StaticImageData; // теперь это может быть строка или StaticImageData
  alt: string;
  objectCover?: string;
  as?: T;
};

type ImageProps<T extends React.ElementType> = ImageOwnProps<T> &
  Omit<React.ComponentProps<T>, keyof ImageOwnProps<T>>;

export const Image = <T extends React.ElementType = "div">({
  className,
  image,
  alt,
  objectCover,
  as,
  ...rest
}: ImageProps<T>) => {
  const Component = as || "div";

  // Преобразование image в строку, извлекая src из StaticImageData, если это объект
  const imageSrc = typeof image === "string" ? image : image?.src;

  return (
    <Component className={className} {...rest}>
      <img
        src={imageSrc}
        alt={alt}
        className={`w-full h-full ${objectCover}`}
      />
    </Component>
  );
};
