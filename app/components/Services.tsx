'use client';
import { Text } from './atoms/Text';
import { Card } from './molecules/Card';
import { useCallback } from 'react';
const Icon1 = '../assets/icon1.webp';
const Icon2 = '../assets/icon2.webp';
const Icon3 = '../assets/icon4.webp';
import { Fade } from 'react-awesome-reveal';
import { useTranslations } from 'next-intl';

const Services = () => {
    const t = useTranslations('Services');
    const keys = ['service1', 'service2', 'service3'] as const;

    const renderServiceIcon = useCallback((element: number) => {
        switch (element) {
            case 0:
                return Icon1;
            case 1:
                return Icon2;
            case 2:
                return Icon3;
            default:
                return '';
        }
    }, []);
    return (
        <section className='w-full h-auto border-t border-b py-12 flex flex-col items-center justify-center lg:px-24 md:px-8 px-5 relative  mb-12'>
            <main className='w-full flex flex-col gap-3 items-center justify-center'>
                <h1 className='text-3xl font-normal text-center pb-2'>
                    <Fade>{t('title')}</Fade>
                </h1>
                <div className='w-full h-auto grid lg:grid-cols-3 md:grid-cols-2 lg:gap-7 md:gap-10 gap-7 z-20 px-8 md:px-0'>
                    {keys.map((card, index) => (
                        <Card
                            cardClass='w-full bg-white flex flex-col items-center  py-6 cursor-pointer transition duration-300 hover:shadow-xl px-5 rounded-xl cardPseudo after:bg-color1'
                            imageWrapperClass="w-[100px] h-[100px] rounded-full overflow-hidden relative z-10 before:content-[''] before:absolute before:top-3 before:right-3 before:w-16 before:h-16 before:bg-color2/30 before:-z-10 before:rounded-tl-3xl before:rounded-br-3xl"
                            cover='object-cover'
                            imageAlt={t(`${card}.title`)}
                            imageSrc={renderServiceIcon(index)}
                            textWrapperClass='w-full flex flex-col items-center gap-2'
                            key={index}
                        >
                            <Text
                                as='h4'
                                className='text-[20px] text-center rounded font-light text-color3'
                            >
                                {t(`${card}.title`)}
                            </Text>
                        </Card>
                    ))}
                </div>
            </main>
        </section>
    );
};

export default Services;
