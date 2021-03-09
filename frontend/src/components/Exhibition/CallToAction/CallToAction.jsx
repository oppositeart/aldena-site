import React from 'react';
import s from './CallToAction.module.scss';
import ContactFormContainer from './ContactForm/ContactFormContainer';

const CallToAction = () => {
    return (
        <div className={`container-fluid ${s.container}`}>
            <div className='container'>
                <div className='row'>
                    <div className={s.header}>
                        <h3>Не знаете как правильно выбрать кухню?</h3>
                        <h3>Получите бесплатную консультацию от специалиста!</h3>
                    </div>
                </div>
                <div className='row'>
                    <ContactFormContainer />
                </div>
            </div>
        </div>
    );
}

export default CallToAction;
