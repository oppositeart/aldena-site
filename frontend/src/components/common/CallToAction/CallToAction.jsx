import React from 'react';
import s from './CallToAction.module.scss';
import ContactFormExtended from './ContactForm/ContactFormExtended';
import withContactForm from '../../../hoc/ContactForm/withContactForm';
import ContactFormSmall from './ContactForm/ContactFormSmall';

const CallToAction = ({headerContent, isExtended = false, customId = ''}) => {
    const ContactFrom = isExtended ? withContactForm(ContactFormExtended) : withContactForm(ContactFormSmall);

    return (
        <div className={`container-fluid ${s.container}`} {...(customId ? {id: customId} : {})}>
            <div className='container'>
                <div className='row'>
                    <div className={s.header}>
                        {headerContent}
                    </div>
                </div>
                <div className='row'>
                    <ContactFrom />
                </div>
            </div>
        </div>
    );
}

export default CallToAction;
