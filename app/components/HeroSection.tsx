'use client';
import Image from 'next/image';

import bgImage from '../assets/HeroVector.png';
import heroImage from '../assets/hero-img.png';

import { Text } from './atoms/Text';
import { Fade, Slide } from 'react-awesome-reveal';

import { useTranslations } from 'next-intl';
import LocaleSwitcher from './LocaleSwitcher';
import { PhoneIncoming } from '@phosphor-icons/react';

// Динамическая загрузка компонентов react-awesome-reveal с отключенным SSR

const HeroSection = () => {
    const t = useTranslations('Intro');

    return (
        <section className='w-full pb-12 lg:h-[100vh] min-h-[700px] h-auto grid md:grid-cols-2 lg:px-24 md:px-8 px-5 pt-24 md:pt-32 lg:pt-0 relative'>
            <div className='absolute top-10 right-10 bg-white p-2 rounded-full z-10'>
                <LocaleSwitcher />
            </div>
            <Image
                className='absolute top-0 right-0 h-[40%] w-[50%] lg:h-[90vh] md:h-[50vh] lg:w-1/2 md:w-[55%]'
                src={bgImage}
                alt='Hero Background Vector'
            />
            <div className='hero-section flex flex-col justify-center md:gap-6 gap-3 md:order-1 order-2'>
                <Fade>
                    <Image
                        className='mb-8 w-[200px] md:w-auto'
                        src='/assets/logo.png'
                        width={200}
                        height={200}
                        alt='logo'
                    />
                    <Text
                        as='h1'
                        className='text-color3  lg:text-7xl md:text-5xl text-3xl font-medium'
                    >
                        {t('title')}
                    </Text>
                    <Text as='div' className='text-color3 py-8 text-[22px] text-justify font-light'>
                        <div dangerouslySetInnerHTML={{ __html: t.raw('description') }} />
                    </Text>
                </Fade>
                <div className='w-full flex md:justify-start justify-between items-center lg:gap-12 md:gap-6 gap-0 '>
                    <div className='flex items-center lg:gap-6 gap-3 cursor-pointer'>
                        <a
                            href='tel:+37378757871'
                            className='group flex items-center relative px-6 py-3 overflow-hidden rounded-[10px] bg-[#EE604C] text-[25px] font-[400] text-white'
                        >
                            <PhoneIncoming fill='#fff' size={28} className='mr-1' />
                            {t('call-me')}
                            <div className='absolute inset-0 h-full w-full scale-0 rounded-[10px] transition-all duration-300 group-hover:scale-100 group-hover:bg-white/30'></div>
                        </a>
                    </div>
                </div>
            </div>
            <div className=' absolute lg:relative top-10 md:top-[30%] lg:top-0 right-0 h-[30%] w-[40%] lg:w-[100%] lg:h-[100%]  flex flex-col items-center justify-end md:order-2 order-1'>
                <Slide direction='right'>
                    <Image
                        className='lg:h-[90%] lg:w-[100%]  w-[90%] h-[100%]'
                        src={heroImage}
                        alt='Hero Background Vector'
                    />
                </Slide>
            </div>
        </section>
    );
};

export default HeroSection;
