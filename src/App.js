import React from 'react';
import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';

function App() {
    return (
        <div>
            <Header />
            <Content />
            <Image />
            <hr />
            <h2>Галерея товарів</h2>
            <div className="gallery">
                <GoodsCard name="Яблуко" price={15} image="https://upload.wikimedia.org/wikipedia/commons/d/d5/Apple15112024.jpg" />
                <GoodsCard name="Груша" price={20} image="https://upload.wikimedia.org/wikipedia/commons/0/02/Pear_fruit.jpg" />
                <GoodsCard name="Виноград" price={25} image="https://upload.wikimedia.org/wikipedia/commons/d/da/GreenGrapes.jpg" />
                <GoodsCard name="Персик" price={18} image="https://upload.wikimedia.org/wikipedia/commons/d/d5/Flameprince_peaches.jpg" />
                <GoodsCard name="Банан" price={22} image="https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg" />
                <GoodsCard name="Апельсин" price={24} image="https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg" />
            </div>
            <p className="credits">Фото фруктів: Wikimedia Commons. Банан та апельсин: Evan-Amos, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> (<a href="https://commons.wikimedia.org/wiki/File:Banana-Single.jpg">банан</a>, <a href="https://commons.wikimedia.org/wiki/File:Orange-Fruit-Pieces.jpg">апельсин</a>).</p>
        </div>
    );
}

export default App;
