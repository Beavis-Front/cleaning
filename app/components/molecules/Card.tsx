import { StaticImageData } from 'next/image';
import { Image } from '../atoms/Image';

type CardProps = {
    cardClass: string;
    imageWrapperClass: string;
    imageAlt: string;
    imageSrc: string | StaticImageData;
    textWrapperClass?: string;
    cover?: string;
    children?: React.ReactNode;
};

export const Card = ({
    cardClass,
    imageWrapperClass,
    imageAlt,
    imageSrc,
    textWrapperClass,
    children,
    cover,
    ...rest
}: CardProps) => {
    return (
        <div className={cardClass} {...rest}>
            <Image
                className={imageWrapperClass}
                objectCover={cover}
                alt={imageAlt}
                image={typeof imageSrc === 'string' ? imageSrc : imageSrc.src} // Конвертируем StaticImageData в строку, если нужно
            />
            <div className={textWrapperClass}>{children}</div>
        </div>
    );
};
