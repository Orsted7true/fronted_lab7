import React, { useState } from 'react';

function Image() {
    const [images, setImages] = useState([600]);
    const photo = 'https://raw.githubusercontent.com/Orsted7true/fronted_lab1/main/leipzig.jpg';

    function add() {
        setImages([...images, 600]);
    }

    function resize(amount) {
        if (images.length > 0) {
            const widths = [...images];
            const last = widths.length - 1;
            widths[last] = Math.max(100, widths[last] + amount);
            setImages(widths);
        }
    }

    function remove() {
        setImages(images.slice(0, -1));
    }

    return (
        <div>
            <div id="images">
                {images.map((width, index) => (
                    <a href="https://www.leipzig.de/" key={index}>
                        <img src={photo} alt="Місто Лейпциг" width={width} />
                    </a>
                ))}
            </div>
            <button type="button" onClick={add}>Додати</button>{' '}
            <button type="button" onClick={() => resize(100)}>Збільшити</button>{' '}
            <button type="button" onClick={() => resize(-100)}>Зменшити</button>{' '}
            <button type="button" onClick={remove}>Видалити</button>
        </div>
    );
}

export default Image;
