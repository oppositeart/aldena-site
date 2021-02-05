// Styles
import s from "./Exhibition.module.scss";

import React from 'react';
import SectionHeader from "../SectionHeader/SectionHeader";
import ExhibitionItem from "./ExhibitionItem/ExhibitionItem";
import ExhibitionItemList from "./ExhibitionItemList/ExhibitionItemList";

const headerTitle = "Распродажа экспозиции";
const headerDescription = "Купить мебель с экспозиции — это решение для людей, которые хотят получить современное, " +
    "качественное изделие по выгодной цене без ожидания его изготовления. Хотите познакомиться с изделием поближе? " +
    "Тогда, ждем Вас в гости по адресу г. Харьков, улица Героев Труда 7, ТРЦ «Караван», 2 этаж, магазин-выставка\t «Aldena». " +
    "Закажите понравившуюся мебель уже сегодня!";

function Exhibition() {
    return (
        <section className="sale" id="rasprodaja">
            <div className="container">
                <div className="row">
                    <div className="col-md-10 offset-md-1">
                        <SectionHeader title={headerTitle} description={headerDescription} />
                    </div>
                </div>
                <div className="row">
                    <ExhibitionItemList />
                </div>
            </div>
        </section>
    );
}

export default Exhibition;
