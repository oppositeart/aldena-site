import React from 'react';
import SectionHeader from "../SectionHeader/SectionHeader";
import ExhibitionItemList from "./ExhibitionItemList/ExhibitionItemList";
import CallToAction from '../common/CallToAction/CallToAction';
import ExhibitionItemListContainer from './ExhibitionItemList/ExhibitionItemListContainer';

const sectionId = "sale";
const headerTitle = "Распродажа экспозиции";
const headerDescription = "Купить мебель с экспозиции — это решение для людей, которые хотят получить современное, " +
    "качественное изделие по выгодной цене без ожидания его изготовления. Хотите познакомиться с изделием поближе? " +
    "Тогда, ждем Вас в гости по адресу г. Харьков, улица Героев Труда 7, ТРЦ «Караван», 2 этаж, магазин-выставка\t «Aldena». " +
    "Закажите понравившуюся мебель уже сегодня!";

const Exhibition = () => {
    return (
        <section className="sale" id={sectionId}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-10 offset-lg-1">
                        <SectionHeader title={headerTitle} description={headerDescription} />
                    </div>
                </div>
                <div className="row">
                    <ExhibitionItemListContainer />
                </div>
            </div>
            <CallToAction
                headerContent={
                    <>
                        <h3>Не знаете как правильно выбрать кухню?</h3>
                        <h3>Получите бесплатную консультацию от специалиста!</h3>
                    </>
                }

            />
        </section>
    );
}

export default Exhibition;
