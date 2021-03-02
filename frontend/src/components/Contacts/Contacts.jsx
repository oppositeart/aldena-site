import React from 'react';
import s from './Contacts.module.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import FeatureBlock from '../common/FeatureBlock/FeatureBlock';
import {faMapMarkerAlt} from '@fortawesome/free-solid-svg-icons';
import {faPhoneAlt} from '@fortawesome/free-solid-svg-icons';
import {faClock} from '@fortawesome/free-regular-svg-icons';
import karavanMebel from 'Assets/images/karavan_mebel.png';
import GoogleMap from '../common/GoogleMap/GoogleMap';

const headerTitle = 'Контакты';
const headerDescription = 'Мы всегда рады видеть Вас в нашем магазине-выставке, и с удовольствием поможем с выбором кухни мечты. ' +
    'Наша продукция призвана дарить радость и нести красоту в Ваш дом!'

const Contacts = () => {
    return (
        <section id={'contacts'}>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-10 offset-lg-1'>
                        <SectionHeader title={headerTitle} description={headerDescription} />
                    </div>
                </div>
                <div className='row'>
                    <div className='col-lg-5 offset-lg-1'>
                        <div className={s.logo}>
                            <img src={karavanMebel} alt='Мебель караван' />
                        </div>
                    </div>
                    <div className='col-lg-5'>
                        <FeatureBlock
                            title={'Адрес'}
                            description={
                                <span className={s.description}>
                                    г. Харьков, улица Героев Труда 7,<br />ТРЦ «Караван», 2 этаж, магазин-выставка&nbsp;«Aldena».
                                </span>
                            }
                            faIcon={faMapMarkerAlt}
                        />
                        <FeatureBlock
                            title={'Время работы'}
                            description={
                                <span className={s.description}>
                                    Ежедневно c 10:00 до 20:00.
                                </span>
                            }
                            faIcon={faClock}
                        />
                        <FeatureBlock
                            title={'Наши телефоны'}
                            description={
                                <span className={s.description}>
                                    <span className={s.phoneOperator}>Vodafone:</span>+38 050 401 93 91
                                    <br />
                                    <span className={s.phoneOperator}>Lifecell:</span>+38 063 667 51 85
                                </span>
                            }
                            faIcon={faPhoneAlt}
                            iconSize={'sm'}
                        />
                    </div>
                </div>
            </div>
            <div className={s.map}>
                <GoogleMap />
            </div>
        </section>
    );
}

export default Contacts;
