import React from 'react';

class Content extends React.Component {
    constructor(props) {
        super(props);
        this.state = { birth: '', education: '' };
    }

    changeColor(field) {
        this.setState(state => ({
            [field]: state[field] === 'blue' ? 'green' : 'blue'
        }));
    }

    render() {
        return (
            <main>
                <p id="birth" className={this.state.birth} onClick={() => this.changeColor('birth')}>
                    Дата народження: 16 січня 2006 року, м. Київ.
                </p>
                <p className={'education ' + this.state.education} onClick={() => this.changeColor('education')}>
                    Освіта: Ліцей "Інтелект" у м. Києві.<br />
                    НТУУ "КПІ ім. Ігоря Сікорського", ФІОТ.<br />
                    Спеціальність: Інженерія програмного забезпечення.<br />
                    Technische Hochschule Augsburg, International Information Systems.
                </p>
                <p>Хобі:</p>
                <ul>
                    <li>Гра на фортепіано</li>
                    <li>Комп'ютерні ігри</li>
                    <li>Програмування</li>
                </ul>
                <p>Улюблені фільми та книги:</p>
                <ol>
                    <li>Аватар (2009)</li>
                    <li>Пірати Карибського моря (2003)</li>
                    <li>1984 (Джордж Орвелл)</li>
                </ol>
                <p>
                    Лейпциг - місто в Німеччині, розташоване у федеральній
                    землі Саксонія. Місто відоме своєю історією, архітектурою
                    та музичною культурою. Мені сподобалися його історичний
                    центр, красиві будівлі та атмосфера міста.
                </p>
            </main>
        );
    }
}

export default Content;
