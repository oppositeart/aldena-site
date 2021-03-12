import React, {useEffect} from 'react';
import s from './ContactForm.module.scss';
import FieldLetters from '../../FormFields/FieldLetters';
import FieldPhone from '../../FormFields/FieldPhone';

const description = 'Получить консультацию';

const ContactFormSmall = ({handleSubmit, isPending, setModalHeader}) => {
    useEffect(() => {
        setModalHeader(description);
    }, [setModalHeader]);

    return (
        <form onSubmit={handleSubmit} className={s.form}>
            <div className='row'>
                <div className='col-lg-3 offset-lg-1'>
                    <FieldLetters name={'name'} placeholder={'Введите Ваше Имя*'} maxLength={30} />
                </div>
                <div className='col-lg-3'>
                    <FieldPhone name={'phone'} placeholder={'Введите номер телефона*'} maxLength={17} />
                </div>
                <div className='col-lg-4'>
                    <button type='submit' className={s.btnSubmit} disabled={isPending}>
                        {description}
                    </button>
                </div>
            </div>
        </form>
    );
}

export default ContactFormSmall;
