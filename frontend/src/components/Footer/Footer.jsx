import React from 'react';
import s from './Footer.module.scss';

const Footer = () => {
    return (
        <section className={s.footer}>
            <div className='container'>
                <div className='row'>
                    <div className='text-center text-lg-start'>
                        <p>Copyright &copy; 2021. All Rights Reserved.</p>
                        <p>Мебельная компания «Aldena»<br/> 2004 - 2021</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Footer;
