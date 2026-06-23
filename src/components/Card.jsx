import React from 'react';
export default function Card(){
    return(
        <div className='maincard'>
            <div className='left-items'>
            <h3>დაჩის მაღაზია</h3>
            <div className='search-items'>
                <input type='search' placeholder='write something...'/>
                <button className='searchbtn'>search</button>
            </div>
            </div>
            <nav>
                <ul><li><a class="defkey" href="./root">მთავარი</a></li>
                <li><a href="./root">ტექნიკის განყოფილება</a></li>
                <li><a href='./root'>საყოფაცხოვრებო ნივთები</a></li>
                <li><a href="./root">ფორუმი</a></li>
                <li><a href="./root">მხარდაჭერა</a></li></ul>
            </nav>
        </div>
    );
}