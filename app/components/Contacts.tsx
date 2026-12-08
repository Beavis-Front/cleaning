'use client';
import {
    CheckCircle,
    Envelope,
    IdentificationCard,
    PaperPlaneTilt,
    PhoneIncoming,
} from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

const Contacts = () => {
    const t = useTranslations('Contact');
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: '',
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setFormData({ name: '', phone: '', message: '' });
                setTimeout(() => {
                    setLoading(false);
                }, 2000);
            } else {
                alert('Ошибка при отправке сообщения.');
            }
        } catch (error) {
            console.error('Ошибка при отправке сообщения:', error);
            alert('Ошибка при отправке сообщения.');
        }
    };

    return (
        <>
            <div className='py-12 border-t '>
                <div className='max-w-7xl mx-auto bg-white my-6 font-[sans-serif]'>
                    <div className='text-center px-6'>
                        <h2 className='text-gray-800 text-3xl font-extrabold'>{t('title')}</h2>
                    </div>

                    <div className='grid lg:grid-cols-3 items-start gap-4 p-2 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.3)] rounded-lg mt-12'>
                        <div className='bg-[#011c2b] rounded-lg p-6 h-full max-lg:order-1'>
                            <h2 className='text-xl text-white'>{t('contactTitle')}</h2>

                            <ul className='mt-16 space-y-8'>
                                <li className='flex items-center'>
                                    <Envelope fill='#fff' size={22} />
                                    <a
                                        href='mailto:domservcie.md@gmail.com'
                                        className='text-sm text-gray-500 ml-4'
                                    >
                                        domservcie.md@gmail.com
                                    </a>
                                </li>
                                <li className='flex items-center'>
                                    <PhoneIncoming fill='#bbb' size={20} />
                                    <a
                                        href='tel:+37378757871'
                                        className=' text-sm text-gray-500 ml-4'
                                    >
                                        +373 78757871
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className='p-4 lg:col-span-2 relative'>
                            {loading && (
                                <div className='absolute left-0 top-0 bg-white opacity-80 w-full h-full rounded-lg z-10'>
                                    <CheckCircle
                                        fill='#5cb85c'
                                        size={65}
                                        className='absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2'
                                    />
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className='grid sm:grid-cols-2 gap-8'>
                                    <div className='relative flex items-center'>
                                        <input
                                            type='text'
                                            id='name'
                                            name='name'
                                            placeholder='Имя'
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className='px-2 py-3 bg-white w-full text-sm text-gray-800 border-b border-gray-300 focus:border-blue-500 outline-none'
                                        />
                                        <IdentificationCard
                                            className=' absolute right-2'
                                            fill='#bbb'
                                            size={24}
                                        />
                                    </div>

                                    <div className='relative flex items-center'>
                                        <input
                                            type='phone'
                                            id='phone'
                                            name='phone'
                                            placeholder='Телефон'
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className='px-2 py-3 bg-white w-full text-sm text-gray-800 border-b border-gray-300 focus:border-blue-500 outline-none'
                                        />
                                        <PhoneIncoming
                                            fill='#bbb'
                                            className=' absolute right-2'
                                            size={20}
                                        />
                                    </div>

                                    <div className='relative flex items-center sm:col-span-2'>
                                        <textarea
                                            id='message'
                                            name='message'
                                            placeholder='Сообщение'
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            className='px-2 pt-3 bg-white w-full text-sm text-gray-800 border-b border-gray-300 focus:border-blue-500 outline-none'
                                        ></textarea>
                                        <Envelope
                                            className='w-[18px] h-[18px] absolute right-2'
                                            fill='#bbb'
                                            size={22}
                                        />
                                    </div>
                                </div>
                                <button
                                    type='submit'
                                    className='mt-12 flex items-center justify-center text-sm lg:ml-auto max-lg:w-full rounded-lg px-4 py-3 tracking-wide text-white bg-[#EE604C] hover:opacity-90'
                                >
                                    <PaperPlaneTilt className='mr-2' fill='#fff' size={22} />
                                    {t('sendMessage')}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Contacts;
