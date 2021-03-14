import React from 'react';
import SectionHeader from '../SectionHeader/SectionHeader';
import s from './About.module.scss';
import FeatureBlock from '../common/FeatureBlock/FeatureBlock';
import {faAward} from '@fortawesome/free-solid-svg-icons';
import {faStopwatch} from '@fortawesome/free-solid-svg-icons';
import {faBusinessTime} from '@fortawesome/free-solid-svg-icons';

const sectionId = 'about'
const headerTitle = 'О нас';
const headerDescription = 'Мебельная компания «Альдена» работает на отечественном рынке с 2004 года. ' +
    'За это время мы заработали отличную репутацию, доверие наших клиентов и накопили большой опыт. ' +
    'Таких успехов нам удалось достичь благодаря разнообразному ассортименту предлогаемой нами продукции, ' +
    'которая изготавливается из современных, качественных материалов и соответствует высоким требованиям ' +
    'предявляемым к современной корпусной мебели.';

const About = (props) => {
    return (
        <section className='about page' id={sectionId}>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-10 offset-lg-1'>
                        <SectionHeader title={headerTitle} description={headerDescription} />
                    </div>
                </div>
                <div className={`row ${s.contentWrapper}`}>
                    <div className='col-lg-8'>
                        <div className={s.parallax}>
                            <div className={s.parallax__inside}></div>
                        </div>
                    </div>
                    <div className='col-lg-4'>
                        <div className='wow fadeInRight' data-wow-duration='1s'>
                            <div className={s.contentHeader}>
                                <h2 className={s.contentHeader__title}>Почему мы Вам <br /> подходим</h2>
                                <p className={s.contentHeader__description}>Производство работает в полном цикле от порезки ДСП до установки изделия. Это
                                    позволяет нам контролировать качество продукции на каждом этапе.</p>
                            </div>
                            <div className='inner_about_desc'>
                                <FeatureBlock faIcon={faAward}
                                              title={'Гарантия качества'}
                                              description={'Мы гарантируем качество своей продукции! Гарантия дейстувет в течении года\n' +
                                ' после сдачи мебели.'} />
                                <FeatureBlock faIcon={faStopwatch}
                                              title={'Скорость изготовления'}
                                              description={'От 3-х недель до 1.5 месяца.'} />
                                <FeatureBlock faIcon={faBusinessTime}
                                              title={'16 лет на рынке'}
                                              description={'За многие годы был отлажен цикл работы производства.'} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
