import React, {useEffect} from 'react';
import s from './ContactForm.module.scss';
import FieldPhone from '../../FormFields/FieldPhone';
import FieldTextarea from '../../FormFields/FieldTextarea';
import FieldNumbers from '../../FormFields/FieldNumbers';
import FieldLetters from '../../FormFields/FieldLetters';

const description = 'Узнать стоимость';

const ContactFormExtended = ({handleSubmit, isPending, setModalHeader}) => {
    useEffect(() => {
        setModalHeader(description);
    }, [setModalHeader]);


    return (
        <form onSubmit={handleSubmit} className={s.form}>
            <div className='row'>
                <div className='col-lg-4'>
                    <FieldLetters name={'name'} placeholder={'Введите Ваше Имя*'} maxLength={30} />
                    <FieldPhone name={'phone'} placeholder={'Введите номер телефона*'} maxLength={17} />
                    <FieldNumbers name={'square'} placeholder={'Площадь помещения (m&sup2;)'} maxLength={6} />
                </div>
                <div className='col-lg-8'>
                    <FieldTextarea addClassName={s.textarea} name={'message'} placeholder={'Дополнительные комментарии...'} maxLength={100} />
                    <button type='submit' className={s.btnSubmit} disabled={isPending}>
                        {description}
                    </button>
                </div>
            </div>
        </form>
    );
}

export default ContactFormExtended;
