import { Plus } from '@phosphor-icons/react/dist/ssr';
import * as Accordion from '@radix-ui/react-accordion';
import { useTranslations } from 'next-intl';

export default function FAQ() {
    const t = useTranslations('FAQ');
    const keys = ['answer1', 'answer2', 'answer3', 'answer4', 'answer5', 'answer6'] as const;
    return (
        <section
            className='w-full h-auto flex flex-col items-center justify-center lg:px-24 md:px-8 px-5 relative  mb-12'
            id='FAQ'
        >
            <h1 className='text-3xl font-normal text-center pb-8'>{t('title')}</h1>
            <Accordion.Root collapsible type='single' className='w-full max-w-4xl'>
                {keys.map((key, index) => (
                    <Accordion.Item
                        value={key}
                        key={index}
                        className='border-b border-slate-200 last:border-0'
                    >
                        <Accordion.Header>
                            <Accordion.Trigger className=' w-full flex justify-between items-center py-5 text-slate-800'>
                                <span className='text-[20px] text-left'>{t(`${key}.title`)}</span>
                                <span>
                                    <Plus size={24} />
                                </span>
                            </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Content className='answer pb-5 text-[18px] font-light'>
                            <div dangerouslySetInnerHTML={{ __html: t.raw(`${key}.text`) }} />
                        </Accordion.Content>
                    </Accordion.Item>
                ))}
            </Accordion.Root>
        </section>
    );
}
